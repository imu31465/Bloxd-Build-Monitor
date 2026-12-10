export const id = 37;
export const ids = [37];
export const modules = {
  11010: (NN, nN, eN) => {
    var tN = {
      "./nintendo/A.svg": 11012,
      "./nintendo/B.svg": 11016,
      "./nintendo/Down.svg": 11019,
      "./nintendo/Home.svg": 11028,
      "./nintendo/LB.svg": 11037,
      "./nintendo/LS.svg": 11043,
      "./nintendo/LT.svg": 11046,
      "./nintendo/Left.svg": 11052,
      "./nintendo/LeftStick.svg": 11061,
      "./nintendo/Menu.svg": 11065,
      "./nintendo/RB.svg": 11071,
      "./nintendo/RS.svg": 11079,
      "./nintendo/RT.svg": 11087,
      "./nintendo/Right.svg": 11090,
      "./nintendo/RightStick.svg": 11093,
      "./nintendo/Up.svg": 11101,
      "./nintendo/View.svg": 11104,
      "./nintendo/X.svg": 11106,
      "./nintendo/Y.svg": 11112,
      "./playstation/A.svg": 11115,
      "./playstation/B.svg": 11122,
      "./playstation/Down.svg": 11127,
      "./playstation/Home.svg": 11135,
      "./playstation/LB.svg": 11137,
      "./playstation/LS.svg": 11144,
      "./playstation/LT.svg": 11152,
      "./playstation/Left.svg": 11154,
      "./playstation/LeftStick.svg": 11158,
      "./playstation/Menu.svg": 11160,
      "./playstation/RB.svg": 11168,
      "./playstation/RS.svg": 11174,
      "./playstation/RT.svg": 11176,
      "./playstation/Right.svg": 11180,
      "./playstation/RightStick.svg": 11188,
      "./playstation/Up.svg": 11194,
      "./playstation/View.svg": 11197,
      "./playstation/X.svg": 11203,
      "./playstation/Y.svg": 11207,
      "./steamdeck/A.svg": 11214,
      "./steamdeck/B.svg": 11221,
      "./steamdeck/Down.svg": 11227,
      "./steamdeck/Home.svg": 11229,
      "./steamdeck/LB.svg": 11234,
      "./steamdeck/LS.svg": 11241,
      "./steamdeck/LT.svg": 11247,
      "./steamdeck/Left.svg": 11255,
      "./steamdeck/LeftStick.svg": 11259,
      "./steamdeck/Menu.svg": 11266,
      "./steamdeck/RB.svg": 11275,
      "./steamdeck/RS.svg": 11283,
      "./steamdeck/RT.svg": 11289,
      "./steamdeck/Right.svg": 11298,
      "./steamdeck/RightStick.svg": 11303,
      "./steamdeck/Up.svg": 11307,
      "./steamdeck/View.svg": 11314,
      "./steamdeck/X.svg": 11320,
      "./steamdeck/Y.svg": 11324,
      "./xbox/A.svg": 11331,
      "./xbox/B.svg": 11340,
      "./xbox/Down.svg": 11349,
      "./xbox/Home.svg": 11356,
      "./xbox/LB.svg": 11364,
      "./xbox/LS.svg": 11367,
      "./xbox/LT.svg": 11375,
      "./xbox/Left.svg": 11382,
      "./xbox/LeftStick.svg": 11384,
      "./xbox/Menu.svg": 11386,
      "./xbox/RB.svg": 11390,
      "./xbox/RS.svg": 11394,
      "./xbox/RT.svg": 11403,
      "./xbox/Right.svg": 11409,
      "./xbox/RightStick.svg": 11414,
      "./xbox/Up.svg": 11418,
      "./xbox/View.svg": 11420,
      "./xbox/X.svg": 11427,
      "./xbox/Y.svg": 11429
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 11010
  },
  7421: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => BN,
      h: () => YN,
      i: () => jN,
      m: () => XN
    });
    var tN = eN(77),
      ON = eN(7425),
      VN = eN(6267),
      uN = eN(1676),
      KN = eN(4695),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(1666),
      rN = eN(2152),
      dN = eN(7447),
      LN = eN(1521);

    function BN(NN) {
      let {
        label: nN,
        onClick: eN,
        checked: tN,
        circleInfoText: ON,
        className: KN,
        disabled: HN,
        note: fN
      } = NN;
      return (0, LN.jsxs)("div", {
        "aria-disabled": HN || void 0,
        "data-pad-focusable": !0,
        className: FN()("SettingBox CheckboxContainer", {
          [KN]: KN,
          SettingBoxDisabled: HN
        }),
        onClick: () => {
          HN || eN(!tN)
        },
        children: [(0, LN.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, LN.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, LN.jsx)(VN.e, {
              className: "SettingsCheckbox",
              checked: tN,
              disabled: HN,
              onChange: () => {}
            })
          }), (0, LN.jsxs)("div", {
            className: "CheckboxText",
            children: [nN, ON && (0, LN.jsx)("span", {
              onClick: NN => NN.stopPropagation(),
              children: (0, LN.jsx)(uN.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ON
              })
            })]
          })]
        }), fN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: fN
        })]
      })
    }

    function jN(NN) {
      let {
        name: nN,
        onChange: eN,
        min: ON,
        max: VN,
        step: KN,
        initValue: HN,
        circleInfoText: fN,
        format: rN,
        formatLabel: dN = rN,
        className: BN,
        padStep: jN,
        disabled: TN = !1,
        selectableMax: hN,
        cappedNote: XN,
        cappedNoteOnPush: YN = !1,
        note: gN,
        onChangeComplete: JN,
        labelAction: iN
      } = NN;
      const [wN, ZN] = (0, tN.useState)(HN), bN = (0, tN.useRef)(HN), [GN, sN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        HN !== bN.current && sN(!1), bN.current = HN, ZN(HN)
      }), [HN]), (0, tN.useEffect)((() => {
        sN(!1)
      }), [hN]);
      const cN = void 0 !== hN && hN < VN,
        oN = cN ? {
          "--slider-selectable": (hN - ON) / (VN - ON)
        } : void 0,
        yN = cN && XN && (!YN || GN) ? XN : gN,
        CN = (0, LN.jsxs)("div", {
          className: "SliderText",
          children: [`${nN}: ${dN?dN(wN):wN}`, fN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: fN
          })]
        });
      return (0, LN.jsxs)("div", {
        className: FN()("SettingBox SettingsSliderDiv", {
          [BN]: BN,
          SettingBoxDisabled: TN,
          SliderCapped: cN
        }),
        style: oN,
        children: [void 0 === iN && CN, void 0 !== iN && (0, LN.jsxs)("div", {
          className: "SliderHeader",
          children: [CN, iN]
        }), (0, LN.jsx)("div", {
          className: "SliderDiv",
          children: (0, LN.jsx)(RN, {
            value: wN,
            min: ON,
            max: VN,
            step: KN,
            onChange: NN => {
              if (cN && NN > hN && sN(!0), cN && NN >= hN && wN === hN) return;
              const nN = cN ? Math.min(NN, hN) : NN;
              cN && nN < hN && sN(!1), bN.current = nN, ZN(nN), eN(nN)
            },
            onChangeComplete: JN && (() => {
              JN(bN.current)
            }),
            format: rN,
            padStep: jN,
            disabled: TN
          })
        }), yN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: yN
        })]
      })
    }
    const TN = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function hN(NN) {
      var nN;
      return (null !== (nN = String(NN).split(".")[1]) && void 0 !== nN ? nN : "").length
    }

    function RN(NN) {
      let {
        value: nN,
        min: eN,
        max: VN,
        step: uN,
        onChange: KN,
        orientation: HN,
        reverse: FN,
        setIsChanging: fN,
        tooltip: rN,
        labels: BN,
        handleLabel: jN,
        format: RN,
        onChangeStart: XN,
        onChangeComplete: YN,
        padStep: gN,
        disabled: JN = !1
      } = NN;
      const iN = (0, tN.useRef)(null),
        wN = (0, tN.useRef)(null);
      (0, tN.useLayoutEffect)((() => {
        var NN, nN, eN;
        const tN = null !== (NN = null === (nN = iN.current) || void 0 === nN ? void 0 : nN.querySelector(".rangeslider")) && void 0 !== NN ? NN : null;
        null === tN || void 0 === tN || tN.setAttribute("data-pad-slider", ""), null === tN || void 0 === tN || tN.setAttribute("data-pad-focusable", ""), null === tN || void 0 === tN || null === (eN = tN.querySelector(".rangeslider__handle")) || void 0 === eN || eN.setAttribute("data-pad-slider-handle", ""), wN.current = tN
      }), []), (0, tN.useLayoutEffect)((() => {
        var NN, nN;
        JN ? null === (NN = wN.current) || void 0 === NN || NN.setAttribute("aria-disabled", "true") : null === (nN = wN.current) || void 0 === nN || nN.removeAttribute("aria-disabled")
      }), [JN]);
      const ZN = Math.max(hN(uN), hN(eN)),
        bN = NN => {
          if (NN >= VN) return VN;
          if (NN <= eN) return eN;
          const nN = Number((Math.round((NN - eN) / uN) * uN + eN).toFixed(ZN));
          return Math.min(VN, Math.max(eN, nN))
        },
        GN = (0, tN.useRef)(YN);
      GN.current = YN, (0, tN.useEffect)((() => {
        const NN = iN.current;
        if (!NN) return;
        const nN = NN => {
          var nN;
          TN.has(NN.key) && (null === (nN = GN.current) || void 0 === nN || nN.call(GN))
        };
        return NN.addEventListener("keyup", nN), () => {
          NN.removeEventListener("keyup", nN)
        }
      }), []);
      const sN = (0, tN.useRef)(null),
        cN = (0, tN.useRef)((() => {}));
      cN.current = () => {
        null === fN || void 0 === fN || fN(!1), null === YN || void 0 === YN || YN()
      }, (0, tN.useLayoutEffect)((() => {
        const NN = sN.current,
          nN = iN.current;
        let eN = !1;
        const tN = () => {
            NN.state.active && NN.handleEnd()
          },
          ON = NN => {
            eN = Array.from(NN.touches).some((NN => NN.target instanceof Node && nN.contains(NN.target))), "touchcancel" !== NN.type || eN || tN()
          },
          VN = () => {
            eN || document.hasFocus() || tN()
          },
          uN = NN => {
            eN || NN.buttons !== 1 << [0, 2, 1][NN.button] || tN()
          };
        return nN.addEventListener("touchstart", ON, !0), nN.addEventListener("touchend", ON, !0), nN.addEventListener("touchcancel", ON, !0), window.addEventListener("blur", VN), document.addEventListener("mousedown", uN, !0), () => {
          nN.removeEventListener("touchstart", ON, !0), nN.removeEventListener("touchend", ON, !0), nN.removeEventListener("touchcancel", ON, !0), window.removeEventListener("blur", VN), document.removeEventListener("mousedown", uN, !0), document.removeEventListener("mousemove", NN.handleDrag), document.removeEventListener("mouseup", NN.handleEnd), NN.state.active && cN.current()
        }
      }), []);
      const oN = (0, tN.useRef)(!1);
      return (0, dN.f)(wN, {
        adjust: NN => {
          if (JN) return;
          const tN = null !== gN && void 0 !== gN ? gN : Math.max(uN, Math.round((VN - eN) / 20 / uN) * uN),
            ON = bN(nN + NN * tN * (FN ? -1 : 1));
          ON !== nN && (null === XN || void 0 === XN || XN(), KN(ON), null === YN || void 0 === YN || YN())
        },
        setFraction: NN => {
          if (JN) return;
          const tN = bN(eN + (FN ? 1 - NN : NN) * (VN - eN));
          tN !== nN && (oN.current || (oN.current = !0, null === XN || void 0 === XN || XN()), KN(tN))
        },
        endDrag: () => {
          oN.current && (oN.current = !1, null === YN || void 0 === YN || YN())
        }
      }), (0, LN.jsx)("div", {
        ref: iN,
        style: {
          display: "contents"
        },
        children: (0, LN.jsx)(ON.e, {
          ref: sN,
          value: nN,
          min: eN,
          max: VN,
          step: uN,
          onChange: (NN, nN) => {
            if ("keydown" !== nN.type) {
              if ("mousemove" === nN.type && 0 === nN.buttons) return void sN.current.handleEnd();
              if (sN.current.state.limit <= 0) return
            }
            KN(bN(NN))
          },
          orientation: HN,
          reverse: FN,
          tooltip: rN,
          labels: BN,
          handleLabel: jN,
          format: RN,
          onChangeStart: () => {
            null === XN || void 0 === XN || XN(), null === fN || void 0 === fN || fN(!0)
          },
          onChangeComplete: () => {
            cN.current()
          }
        })
      })
    }
    async function XN() {
      const NN = fN.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await NN.getResult() && (0, rN.reloadBloxd)()
    }

    function YN(NN) {
      let {
        label: nN,
        options: eN,
        value: tN,
        onChange: ON,
        circleInfoText: VN
      } = NN;
      return (0, LN.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, LN.jsxs)("div", {
          className: "SliderText",
          children: [nN, VN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: VN
          })]
        }), (0, LN.jsx)(KN.b, {
          ariaLabel: nN,
          options: eN,
          value: tN,
          onChange: ON
        })]
      })
    }
  },
  11511: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => VN,
      e: () => uN,
      h: () => HN
    });
    var tN = eN(2468);

    function ON() {
      var NN, nN;
      return null !== (NN = null === (nN = tN.e.get("_spectatorHud")) || void 0 === nN ? void 0 : nN.watchingId) && void 0 !== NN ? NN : null
    }

    function VN() {
      return null !== ON()
    }

    function uN(NN) {
      return function() {
        VN() || NN(...arguments)
      }
    }

    function KN(NN, nN) {
      if (null === NN || void 0 === NN) return !1;
      const eN = ON();
      return null === eN ? nN(NN) : `${NN}` === `${eN}`
    }

    function HN(NN) {
      let nN = ON();
      return tN.e.subscribe("_spectatorHud", (() => {
        const eN = ON();
        eN !== nN && (nN = eN, NN(eN))
      }))
    }
  },
  10953: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => ON,
      h: () => VN,
      l: () => dN,
      o: () => rN,
      p: () => FN,
      s: () => KN,
      t: () => tN,
      x: () => LN,
      z: () => BN
    });
    const tN = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      ON = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: tN
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      VN = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      uN = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      KN = NN => {
        var nN;
        return null !== (nN = uN.find((nN => nN.includes(NN)))) && void 0 !== nN ? nN : [NN]
      },
      HN = Object.fromEntries(ON.flatMap((NN => {
        let {
          group: nN,
          actions: eN
        } = NN;
        return eN.map((NN => [NN, nN]))
      }))),
      FN = NN => HN[NN],
      fN = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      rN = NN => {
        var nN;
        return [FN(NN), ...null !== (nN = fN[NN]) && void 0 !== nN ? nN : []]
      },
      dN = new Set(["menu", "inventory", "keyboard"]),
      LN = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      BN = new Set(["forward", "backward", "left", "right"])
  },
  10950: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => XN,
      D: () => bN,
      E: () => fN,
      G: () => ZN,
      J: () => cN,
      e: () => RN,
      f: () => gN,
      h: () => dN,
      i: () => LN,
      l: () => yN,
      p: () => sN,
      r: () => GN,
      s: () => YN,
      w: () => oN,
      y: () => wN
    });
    var tN = eN(10953),
      ON = eN(10956),
      VN = eN(10926),
      uN = eN(10978);
    const KN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = tN.b.find((nN => {
          let [eN] = nN;
          return eN === NN
        }))) || void 0 === eN ? void 0 : eN[1]) && void 0 !== nN ? nN : NN
      },
      HN = (NN, nN) => {
        var eN;
        const ON = KN(nN);
        return null !== (eN = NN[ON]) && void 0 !== eN ? eN : tN.h[ON]
      },
      FN = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((NN => {
        let [nN, eN] = NN;
        return [
          [nN, eN],
          [eN, nN]
        ]
      }))),
      fN = (NN, nN) => null !== NN && void 0 !== NN ? NN : "nintendo" === nN,
      rN = NN => fN((0, ON.i)().swapConfirmBack, (0, ON.l)()) && FN.get(NN) || NN,
      dN = NN => HN((0, ON.i)().bindings, rN(NN)),
      LN = NN => tN.h[KN(rN(NN))],
      BN = Object.keys(tN.h),
      jN = NN => "gameplay" === (0, tN.p)(NN) ? ["gameplay"] : (0, tN.o)(NN),
      TN = (NN, nN) => {
        const eN = jN(nN);
        return jN(NN).some((NN => eN.includes(NN)))
      },
      hN = (NN, nN, eN) => {
        const ON = HN(NN, nN),
          uN = new Set((0, tN.s)(nN)),
          FN = [...uN];
        for (let tN = FN.pop(); tN; tN = FN.pop())
          for (const nN of BN) {
            const VN = HN(NN, nN);
            uN.has(nN) || VN !== eN && VN !== ON || !TN(tN, nN) || (uN.add(nN), FN.push(nN))
          }
        const fN = {
          ...NN
        };
        for (const rN of uN) {
          const nN = HN(NN, rN) === ON ? eN : ON,
            uN = (0, tN.o)(rN).some((NN => tN.l.has(NN)));
          if ((0, VN.H)(nN) && uN) return null;
          fN[KN(rN)] = nN
        }
        for (const VN of Object.keys(fN)) fN[VN] === tN.h[VN] && delete fN[VN];
        return fN
      },
      RN = (NN, nN) => null !== hN((0, ON.i)().bindings, rN(NN), nN),
      XN = (NN, nN) => {
        if (dN(NN) === nN) return !0;
        const eN = hN((0, ON.i)().bindings, rN(NN), nN);
        return !!eN && ((0, ON.n)({
          bindings: eN
        }), !0)
      },
      YN = (NN, nN) => {
        const eN = (0, tN.s)(nN);
        return BN.filter((nN => KN(nN) === nN && !eN.includes(nN) && HN(NN, rN(nN)) !== dN(nN)))
      },
      gN = ["southpaw", "triggersSwapped"],
      JN = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      iN = NN => Object.keys(JN[NN]),
      wN = (NN, nN) => "southpaw" === NN ? nN.swapSticks : iN(NN).every((eN => HN(nN.bindings, eN) === JN[NN][eN])),
      ZN = (NN, nN) => {
        const eN = (0, ON.i)();
        let VN = eN.bindings;
        for (const ON of iN(NN)) {
          const eN = nN ? JN[NN][ON] : tN.h[ON];
          if (VN = hN(VN, ON, eN), !VN) return !1
        }
        return (0, ON.n)({
          swapSticks: "southpaw" === NN ? nN : eN.swapSticks,
          bindings: VN
        }), !0
      },
      bN = () => {
        (0, ON.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      GN = () => (0, ON.i)().swapSticks ? "RightStick" : "LeftStick",
      sN = () => (0, ON.i)().swapSticks ? "LeftStick" : "RightStick",
      cN = NN => (0, ON.i)().swapSticks && (0, VN.H)(NN),
      oN = NN => cN(NN) ? GN() : sN(),
      yN = NN => {
        if (tN.z.has(NN)) return GN();
        const nN = tN.x[NN];
        return nN && ("leaderboard" !== nN || (0, uN.e)(NN, (0, uN.b)())) ? dN(nN) : null
      }
  },
  10909: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ControllerCategory: () => wK,
      ControllerGlyph: () => GO,
      ControllerRoot: () => iu,
      PadLobbyShortcuts: () => Uu,
      PadSneakChip: () => ou,
      PadTooltip: () => Cu,
      attachPressToContinue: () => Wu,
      getBoundButton: () => fN.h,
      getControllerSettings: () => dN.i,
      getGlyphForNoaAction: () => fN.l,
      getInventoryCursorState: () => bK,
      getMenuShortcutButton: () => Ee,
      getPadGlyphIconName: () => Gu,
      getPadGlyphIconUrl: () => su,
      getPadRepeatTiming: () => jN.f,
      handOverPadFocus: () => sK,
      hasActivePad: () => ZK,
      isPadSteppingSlots: () => GK
    });
    const tN = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var ON = eN(1441),
      VN = eN(1745),
      uN = eN(10918),
      KN = eN(99),
      HN = eN(21),
      FN = eN(27),
      fN = eN(10950),
      rN = eN(10981),
      dN = eN(10956),
      LN = eN(10984),
      BN = eN(10926),
      jN = eN(11437),
      TN = eN(11442),
      hN = eN(2082);
    const RN = (NN, nN, eN) => Math.max(nN, Math.min(eN, NN)),
      XN = NN => Math.min(NN.width, NN.height) / 720,
      YN = NN => Math.max(.15, NN);
    class gN {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(NN, nN) {
        const eN = Math.hypot(NN.x, NN.y) >= (NN => Math.max(.3, NN))(nN);
        return this.locked ? (this.locked = eN, !1) : eN
      }
    }
    const JN = (NN, nN) => {
        const eN = RN(nN.dtMs, 0, 100),
          tN = eN / 1e3,
          ON = XN(nN.viewport) * (nN.cursorSpeedPercent / 100),
          VN = (0, BN.j)(nN.stick, YN(nN.moveDeadzone)),
          uN = Math.hypot(VN.x, VN.y),
          KN = ((NN, nN, eN) => {
            if (nN < .3) return 0;
            const tN = eN / 350;
            return nN >= .85 ? Math.min(1, NN + tN) : Math.max(0, NN - tN)
          })(NN.speedRamp, uN, eN);
        let HN = NN.x,
          FN = NN.y;
        if (uN > 0) {
          const NN = .45 + .55 * KN,
            eN = nN.context.overInteractive ? .45 : 1,
            fN = 1400 * (NN => {
              const nN = RN(NN, 0, 1);
              return .3 * nN + .7 * nN * nN
            })(uN) * ON * NN * eN;
          HN += VN.x / uN * fN * tN, FN += VN.y / uN * fN * tN
        }
        const fN = Math.hypot(nN.dpad.x, nN.dpad.y);
        if (fN > 0) {
          const NN = 500 * ON;
          HN += nN.dpad.x / fN * NN * tN, FN += nN.dpad.y / fN * NN * tN
        }
        const rN = nN.context.magnetTarget;
        if (rN && uN < .3 && 0 === fN) {
          const NN = ((NN, nN, eN, tN, ON) => {
            const VN = nN.x - NN.x,
              uN = nN.y - NN.y,
              KN = Math.hypot(VN, uN);
            if (0 === KN) return {
              x: 0,
              y: 0
            };
            const HN = Math.min(KN, ON * (1 - tN / .3));
            let FN = VN / KN * HN,
              fN = uN / KN * HN;
            if (tN > 0) {
              const NN = eN.x / tN,
                nN = eN.y / tN,
                ON = FN * NN + fN * nN;
              ON < 0 && (FN -= ON * NN, fN -= ON * nN)
            }
            return {
              x: FN,
              y: fN
            }
          })({
            x: HN,
            y: FN
          }, rN, VN, uN, 120 * XN(nN.viewport) * tN);
          HN += NN.x, FN += NN.y
        }
        return {
          x: RN(HN, 0, Math.max(0, nN.viewport.width - 1)),
          y: RN(FN, 0, Math.max(0, nN.viewport.height - 1)),
          speedRamp: KN
        }
      },
      iN = NN => {
        const nN = (0, BN.j)(NN, .2);
        return 0 !== nN.x || 0 !== nN.y
      },
      wN = (NN, nN) => {
        const eN = (0, BN.j)(NN, .2),
          tN = Math.hypot(eN.x, eN.y);
        if (0 === tN) return {
          x: 0,
          y: 0
        };
        const ON = tN * tN * 1600,
          VN = RN(nN, 0, 100) / 1e3;
        return {
          x: eN.x / tN * ON * VN,
          y: eN.y / tN * ON * VN
        }
      },
      ZN = (NN, nN) => "y" === nN ? NN.scrollHeight > NN.clientHeight + 1 : NN.scrollWidth > NN.clientWidth + 1,
      bN = (NN, nN) => {
        if (!ZN(NN, nN)) return !1;
        const eN = getComputedStyle(NN),
          tN = "y" === nN ? eN.overflowY : eN.overflowX;
        return "auto" === tN || "scroll" === tN
      },
      GN = (NN, nN, eN) => {
        for (let VN = NN instanceof HTMLElement ? NN : null !== (tN = null === NN || void 0 === NN ? void 0 : NN.parentElement) && void 0 !== tN ? tN : null; VN; VN = VN.parentElement) {
          var tN;
          if (bN(VN, nN)) return VN;
          if (VN === eN) return null
        }
        if (eN) return null;
        const ON = document.scrollingElement;
        return ON instanceof HTMLElement && ZN(ON, nN) ? ON : null
      },
      sN = new WeakMap,
      cN = (NN, nN) => {
        const eN = performance.now(),
          tN = sN.get(NN);
        if (tN && tN.axis === nN && eN - tN.atMs < 500 && (!tN.container || tN.container.isConnected)) return tN.container;
        const ON = oN(NN, nN);
        return sN.set(NN, {
          axis: nN,
          atMs: eN,
          container: ON
        }), ON
      },
      oN = (NN, nN) => {
        let eN = bN(NN, nN) ? NN : null,
          tN = eN ? eN.clientWidth * eN.clientHeight : 0;
        for (const ON of NN.querySelectorAll("*")) {
          const NN = ON.clientWidth * ON.clientHeight;
          NN > tN && bN(ON, nN) && (eN = ON, tN = NN)
        }
        return eN
      },
      yN = (NN, nN, eN) => "y" === nN ? eN < 0 ? NN.scrollTop > 0 : NN.scrollTop + NN.clientHeight < NN.scrollHeight - 1 : eN < 0 ? NN.scrollLeft > 0 : NN.scrollLeft + NN.clientWidth < NN.scrollWidth - 1,
      CN = (NN, nN, eN) => {
        "y" === nN ? NN.scrollBy({
          top: eN,
          behavior: "instant"
        }) : NN.scrollBy({
          left: eN,
          behavior: "instant"
        })
      },
      MN = NN => {
        if (!NN || NN === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const nN = NN.getBoundingClientRect(),
          eN = Math.max(0, nN.left),
          tN = Math.max(0, nN.top);
        return new DOMRect(eN, tN, Math.min(window.innerWidth, nN.right) - eN, Math.min(window.innerHeight, nN.bottom) - tN)
      },
      DN = (NN, nN) => NN.left < nN.right && nN.left < NN.right && NN.top < nN.bottom && nN.top < NN.bottom;
    var pN = eN(77),
      vN = eN(1354),
      IN = eN.n(vN),
      SN = eN(1521);
    let kN = 0,
      UN = !1;
    class QN {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(NN) {
        this.element = NN, this.shownKey = "", this.gap = null
      }
      show(NN) {
        const nN = this.element;
        if (!nN) return;
        const eN = NN ? this.keepOnScreen(nN, NN) : null,
          tN = eN ? `${eN.left},${eN.top},${eN.width},${eN.height}` : "";
        if (tN === this.shownKey) return;
        const ON = "" === this.shownKey;
        this.shownKey = tN, nN.classList.toggle("Visible", null !== eN), eN && (nN.classList.toggle("Snap", ON), nN.style.width = `${eN.width}px`, nN.style.height = `${eN.height}px`, nN.style.transform = `translate(${eN.left}px, ${eN.top}px)`, ON && (nN.offsetWidth, nN.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(NN, nN) {
        var eN;
        const tN = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!UN){UN=!0;const NN=document.createElement("div");NN.setAttribute("aria-hidden","true"),NN.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(NN),new ResizeObserver((()=>{kN++})).observe(NN)}return String(kN)})()}`;
        (null === (eN = this.gap) || void 0 === eN ? void 0 : eN.key) !== tN && (this.gap = {
          px: parseFloat(getComputedStyle(NN).paddingLeft) || 0,
          key: tN
        });
        const ON = this.gap.px + 2,
          VN = Math.max(nN.left, ON),
          uN = Math.max(nN.top, ON),
          KN = Math.min(nN.left + nN.width, window.innerWidth - ON),
          HN = Math.min(nN.top + nN.height, window.innerHeight - ON);
        return KN <= VN || HN <= uN ? nN : {
          left: VN,
          top: uN,
          width: KN - VN,
          height: HN - uN
        }
      }
    }
    const lN = NN => {
      let {
        placer: nN,
        className: eN
      } = NN;
      const tN = (0, pN.useCallback)((NN => {
        nN.setElement(NN)
      }), [nN]);
      return (0, SN.jsx)("div", {
        ref: tN,
        className: IN()("PadReticle", eN),
        "aria-hidden": !0
      })
    };
    var xN = eN(11449);
    const aN = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const PN = new class {
      constructor() {
        this.state = aN, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(NN) {
        if (nN = this.state, eN = NN, (nN.visible || eN.visible) && (nN.visible !== eN.visible || nN.x !== eN.x || nN.y !== eN.y || nN.pressed !== eN.pressed)) {
          var nN, eN;
          this.state = NN;
          for (const nN of this.listeners) nN(NN)
        }
      }
      hide() {
        this.set(aN)
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    };
    var EN = eN(11467);
    const mN = (NN, nN) => {
        let {
          kind: eN,
          holding: tN,
          hasPress: ON,
          hasBack: VN,
          slotHasItem: uN
        } = nN;
        switch (NN) {
          case "primary":
            return "slot" === eN ? "slotPrimary" : "recipe" === eN || "button" === eN ? ON ? "pressPrimary" : "click" : "textField" === eN ? "openKeyboard" : null;
          case "secondary":
            return "slot" === eN ? "slotSecondary" : "button" !== eN && "recipe" !== eN || !ON ? null : "pressSecondary";
          case "quickMove":
            return "slot" === eN && uN ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === eN && uN && !tN ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return tN ? "cancel" : VN ? "pressBack" : "close"
        }
      },
      WN = NN => {
        const nN = [];
        if (NN.hotbarPicking) return nN.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), nN.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), nN;
        if (NN.holding) "slot" === NN.kind ? (nN.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), nN.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === NN.kind && nN.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), nN.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), nN.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), NN.openButtonCloses && nN.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var eN;
          "slot" === NN.kind && NN.slotHasItem ? (nN.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), nN.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), nN.push({
            actions: ["inventoryQuickMove"],
            labelKey: NN.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), nN.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), nN.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== NN.kind && "recipe" !== NN.kind || !NN.pressHints ? "button" === NN.kind || "recipe" === NN.kind ? nN.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === NN.kind && nN.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (NN.pressHints.primary && nN.push({
            actions: ["inventoryPrimary"],
            labelKey: NN.pressHints.primary
          }), NN.pressHints.secondary && nN.push({
            actions: ["inventorySecondary"],
            labelKey: NN.pressHints.secondary
          }));
          const tN = null === (eN = NN.pressHints) || void 0 === eN ? void 0 : eN.back;
          tN && nN.push({
            actions: ["inventoryClose"],
            labelKey: tN
          });
          const ON = [];
          NN.openButtonCloses && ON.push("inventory"), tN || ON.push("inventoryClose"), ON.length > 0 && nN.push({
            actions: ON,
            labelKey: "inventoryClose"
          })
        }
        return nN.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), NN.hasCategories ? nN.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : NN.hasList && nN.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), nN
      };
    var zN = eN(11472),
      qN = eN(2929);
    class AN {
      constructor(NN) {
        this.probes = NN, this.byContainer = new Map, this.byParent = new Map
      }
      find(NN, nN) {
        const eN = GN(NN, "y", nN);
        if (!eN) return null;
        let tN = this.byContainer.get(eN);
        return tN || (this.probes.push({
          element: eN,
          rect: tn(eN.getBoundingClientRect())
        }), tN = {
          container: eN,
          box: MN(eN),
          group: en(eN)
        }, this.byContainer.set(eN, tN)), tN
      }
      findForParent(NN, nN) {
        let eN = this.byParent.get(NN);
        return void 0 === eN && (eN = this.find(NN, nN), this.byParent.set(NN, eN)), eN
      }
    }
    const Nn = new WeakMap;
    let nn = 0;
    const en = NN => {
        let nN = Nn.get(NN);
        return nN || (nN = "el:" + nn++, Nn.set(NN, nN)), nN
      },
      tn = NN => ({
        left: NN.left,
        top: NN.top,
        width: NN.width,
        height: NN.height
      }),
      On = NN => NN.width > 0 && NN.height > 0,
      Vn = (NN, nN) => On(NN) && NN.left + NN.width > 0 && NN.top + NN.height > 0 && NN.left < nN.width && NN.top < nN.height,
      un = (NN, nN, eN) => {
        const tN = NN.top + NN.height / 2;
        return Vn(NN, nN) && (!eN || tN >= eN.top && tN <= eN.bottom)
      },
      Kn = NN => ({
        x: NN.left + NN.width / 2,
        y: NN.top + NN.height / 2
      }),
      Hn = (NN, nN, eN) => NN < 0 ? eN >= 0 ? 0 : nN - 1 : ((NN + eN) % nN + nN) % nN,
      Fn = NN => "Left" === NN || "Right" === NN,
      fn = (NN, nN, eN) => {
        const tN = Fn(eN),
          ON = tN ? NN.top : NN.left,
          VN = tN ? NN.height : NN.width,
          uN = tN ? nN.top : nN.left,
          KN = tN ? nN.height : nN.width,
          HN = Math.max(0, Math.max(uN - (ON + VN), ON - (uN + KN)));
        return VN > 1.5 * KN ? {
          gap: HN,
          offset: Math.max(0, uN - ON) + .1 * Math.max(0, ON - uN)
        } : {
          gap: HN,
          offset: Math.abs(uN + KN / 2 - (ON + VN / 2))
        }
      },
      rn = (NN, nN, eN) => {
        const tN = ((NN, nN, eN) => {
          const tN = Kn(NN),
            ON = Kn(nN),
            VN = Fn(eN) ? Math.min(NN.width, nN.width) / 4 : Math.min(NN.height, nN.height) / 4;
          switch (eN) {
            case "Right":
              return ON.x - tN.x >= VN ? Math.max(0, nN.left - (NN.left + NN.width)) : null;
            case "Left":
              return tN.x - ON.x >= VN ? Math.max(0, NN.left - (nN.left + nN.width)) : null;
            case "Down":
              return ON.y - tN.y >= VN ? Math.max(0, nN.top - (NN.top + NN.height)) : null;
            case "Up":
              return tN.y - ON.y >= VN ? Math.max(0, NN.top - (nN.top + nN.height)) : null
          }
        })(NN, nN, eN);
        if (null === tN) return null;
        const ON = fn(NN, nN, eN);
        return tN + 3 * ON.gap + .5 * ON.offset
      },
      dn = (NN, nN) => nN.visible || null !== nN.scrollGroup && nN.scrollGroup === NN.scrollGroup,
      Ln = (NN, nN, eN, tN) => {
        let ON = null,
          VN = 1 / 0;
        for (const uN of nN) {
          if (uN.key === NN.key || !dn(NN, uN) || !tN(uN)) continue;
          const nN = rn(NN.rect, uN.rect, eN);
          null !== nN && nN < VN && (ON = uN, VN = nN)
        }
        return ON
      },
      Bn = (NN, nN, eN) => {
        const tN = Ln(NN, nN, eN, (() => !0));
        if (!tN || Fn(eN) || null === NN.scrollGroup || tN.scrollGroup === NN.scrollGroup) return tN;
        const ON = Ln(NN, nN, eN, (nN => 0 === fn(NN.rect, nN.rect, eN).gap));
        return null !== ON && void 0 !== ON ? ON : tN
      },
      jn = (NN, nN, eN) => {
        let tN = null,
          ON = 1 / 0;
        for (const VN of nN) {
          if (!VN.visible || eN && !eN(VN)) continue;
          const nN = Kn(VN.rect),
            uN = Math.hypot(nN.x - NN.x, nN.y - NN.y);
          uN < ON && (tN = VN, ON = uN)
        }
        return tN
      },
      Tn = NN => {
        const {
          rect: nN,
          clip: eN
        } = NN;
        if (!eN) return nN;
        const tN = Math.max(nN.left, eN.left),
          ON = Math.max(nN.top, eN.top);
        return {
          left: tN,
          top: ON,
          width: Math.min(nN.left + nN.width, eN.left + eN.width) - tN,
          height: Math.min(nN.top + nN.height, eN.top + eN.height) - ON
        }
      },
      hn = (NN, nN) => nN.x >= NN.left && nN.x < NN.left + NN.width && nN.y >= NN.top && nN.y < NN.top + NN.height,
      Rn = (NN, nN) => {
        let eN = null,
          tN = 1 / 0;
        for (const ON of nN) {
          const nN = Tn(ON);
          (ON.visible || ON.clip) && hn(nN, NN) && (nN.width * nN.height < tN && (eN = ON, tN = nN.width * nN.height))
        }
        return eN
      },
      Xn = NN => {
        let nN = null;
        for (const eN of NN) {
          if (!eN.visible) continue;
          if (!nN) {
            nN = eN;
            continue
          }
          const NN = Math.min(nN.rect.height, eN.rect.height) / 2,
            tN = eN.rect.top - nN.rect.top;
          (tN < -NN || Math.abs(tN) <= NN && eN.rect.left < nN.rect.left) && (nN = eN)
        }
        return nN
      },
      Yn = (NN, nN, eN, tN, ON) => {
        const VN = ON % nN,
          uN = Math.floor(ON / nN);
        return {
          left: NN.left + VN * eN,
          top: NN.top + uN * tN,
          width: NN.width,
          height: NN.height
        }
      },
      gn = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Jn = ".LazyLoadedItemWrapper",
      wn = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Zn = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      bn = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Gn = NN => NN.hasAttribute("data-inven-idx") ? "slot" : NN.hasAttribute("data-recipe-key") ? "recipe" : NN.hasAttribute("data-craft-ingredient") || (0, qN.x)(NN) ? "info" : (0, xN.F)(NN) ? "textField" : "button",
      sn = (NN, nN) => "slot" === nN ? Number(NN.getAttribute("data-inven-idx")) : null,
      cn = NN => NN.matches(Jn) ? NN.querySelector(wn) : NN,
      yn = NN => {
        var nN, eN;
        return {
          element: NN,
          recipe: null !== (nN = NN && (null === (eN = cn(NN)) || void 0 === eN ? void 0 : eN.getAttribute("data-recipe-key"))) && void 0 !== nN ? nN : null
        }
      },
      Cn = NN => {
        const nN = cn(NN);
        if (!nN) return {
          kind: "pending",
          idx: null
        };
        const eN = Gn(nN);
        return {
          kind: eN,
          idx: sn(nN, eN)
        }
      },
      Mn = NN => {
        const nN = [];
        for (const [eN, tN] of Zn) {
          NN.matches(tN) && nN.push([eN, NN]);
          for (const ON of NN.querySelectorAll(tN)) nN.push([eN, ON])
        }
        return nN
      },
      Dn = (NN, nN) => {
        for (const [eN, tN] of NN)
          if (tN.contains(nN)) return eN;
        return "other"
      },
      pn = (NN, nN, eN, tN, ON, VN, uN, KN) => {
        var HN;
        const FN = NN.children,
          fN = tn(FN[0].getBoundingClientRect()),
          rN = [{
            element: FN[0],
            rect: fN
          }];
        if (VN.push(rN[0]), 0 === fN.width || 0 === fN.height) return;
        let dN = 1;
        for (; dN < FN.length && Math.abs(FN[dN].getBoundingClientRect().top - fN.top) < 1;) dN++;
        const LN = NN => {
            const nN = {
              element: FN[NN],
              rect: tn(FN[NN].getBoundingClientRect())
            };
            return VN.push(nN), rN.push(nN), nN.rect
          },
          BN = dN > 1 ? LN(1).left - fN.left : fN.width,
          jN = FN.length > dN ? LN(dN).top - fN.top : fN.height,
          TN = uN.find(NN, nN);
        let hN = null;
        if (TN) {
          var RN;
          const {
            container: NN,
            box: nN
          } = TN;
          hN = null !== (RN = KN.get(NN)) && void 0 !== RN ? RN : null, hN || (hN = {
            top: NN.scrollTop,
            left: NN.scrollLeft,
            box: nN,
            viewport: tN,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, KN.set(NN, hN)), hN.probes.push(...rN)
        }
        const XN = ON.length;
        for (let iN = 0; iN < FN.length; iN++) {
          var YN, gN, JN;
          const NN = FN[iN],
            nN = Yn(fN, dN, BN, jN, iN),
            VN = NN.firstElementChild ? NN.querySelector(wn) : null,
            uN = VN ? Gn(VN) : "pending";
          ON.push({
            key: en(NN),
            rect: nN,
            panel: eN,
            scrollGroup: null !== (YN = null === TN || void 0 === TN ? void 0 : TN.group) && void 0 !== YN ? YN : null,
            visible: un(nN, tN, null === TN || void 0 === TN ? void 0 : TN.box),
            clip: null !== (gN = null === TN || void 0 === TN ? void 0 : TN.box) && void 0 !== gN ? gN : null,
            element: NN,
            kind: uN,
            idx: VN ? sn(VN, uN) : null,
            scrollContainer: null !== (JN = null === TN || void 0 === TN ? void 0 : TN.container) && void 0 !== JN ? JN : null
          })
        }
        null === (HN = hN) || void 0 === HN || HN.targets.push(...ON.slice(XN))
      },
      vn = NN => NN instanceof Element && null !== NN.closest(Jn),
      In = NN => null !== NN.scrollContainer && vn(NN.element);
    class Sn {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(NN, nN, eN, tN) {
        this.latched = {
          source: NN,
          focusKey: nN,
          sinceMs: eN,
          hold: {
            id: ++this.presses,
            holdMs: tN
          }
        }
      }
      update(NN, nN, eN) {
        const tN = this.latched;
        return tN ? NN && nN === tN.focusKey ? eN - tN.sinceMs < tN.hold.holdMs ? null : (this.latched = null, tN.source) : (this.latched = null, null) : null
      }
      getHold() {
        var NN, nN;
        return null !== (NN = null === (nN = this.latched) || void 0 === nN ? void 0 : nN.hold) && void 0 !== NN ? NN : null
      }
      reset() {
        this.latched = null
      }
    }
    var kn = eN(11476);
    const Un = {
        kind: "none"
      },
      Qn = NN => ({
        x: NN.clientX,
        y: NN.clientY
      }),
      xn = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class an {
      constructor() {
        this.hovered = Un, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(NN, nN, eN, tN, ON) {
        const VN = null !== nN ? {
            kind: "slot",
            idx: nN
          } : eN ? {
            kind: "element",
            element: eN
          } : Un,
          uN = `${ON}|${Math.round(tN.clientX)},${Math.round(tN.clientY)}`,
          KN = (HN = this.hovered, FN = VN, "slot" === HN.kind && "slot" === FN.kind ? HN.idx === FN.idx : "element" === HN.kind && "element" === FN.kind ? HN.element === FN.element : HN.kind === FN.kind);
        var HN, FN;
        if (KN && uN === this.signature) return;
        const fN = !KN || ON !== this.holding || "" === this.signature;
        this.signature = uN, this.holding = ON, this.lastPoint = tN;
        const rN = this.hovered;
        if (this.hovered = VN, "slot" === VN.kind) return this.leaveElement(rN, null, tN), void(fN ? NN.hover(VN.idx, tN) : NN.moveTo(tN));
        if (KN) return void("element" === VN.kind ? (0, xN.n)(VN.element, VN.element, Qn(tN)) : NN.hover(null, tN));
        NN.hover(null, tN);
        const dN = "element" === VN.kind ? VN.element : null;
        "element" === rN.kind ? (0, xN.n)(rN.element, dN, Qn(tN)) : dN && (0, xN.n)(null, dN, Qn(tN))
      }
      invalidate() {
        this.signature = ""
      }
      clear(NN) {
        const nN = this.hovered;
        this.hovered = Un, this.signature = "", "none" !== nN.kind && (this.leaveElement(nN, null, this.lastPoint), NN && "slot" === nN.kind && NN.hover(null, this.lastPoint))
      }
      leaveElement(NN, nN, eN) {
        "element" === NN.kind && (0, xN.n)(NN.element, nN, Qn(eN))
      }
    }
    class Pn {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(NN, nN) {
        iN(NN) && (this.lastTiltedMs = nN)
      }
      allowsClick(NN) {
        return NN - this.lastTiltedMs > 150
      }
    }
    class En {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(NN) {
        return 0 !== (0, BN.j)(NN, .2).y
      }
      step(NN, nN, eN) {
        NN !== this.container && (this.container = NN, this.remainder = 0);
        const tN = wN(nN, eN).y;
        if (0 === tN) return this.remainder = 0, !1;
        const ON = this.remainder + tN,
          VN = Math.trunc(ON);
        if (this.remainder = ON - VN, 0 === VN) return !1;
        const uN = NN.scrollTop;
        return NN.scrollTop = uN + VN, NN.scrollTop !== uN
      }
      current() {
        var NN;
        return null !== (NN = this.container) && void 0 !== NN && NN.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var mn = eN(11482);
    const Wn = "[data-pad-inventory-default]",
      zn = ".HotBarGameItemsContainer .InvenItem.Selected",
      qn = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      An = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Ne = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      ne = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      ee = [...Ne, ...ne],
      te = () => {
        return NN = (0, fN.h)("inventory"), !ee.map(fN.h).includes(NN) && !(0, BN.H)(NN);
        var NN
      },
      Oe = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Ve = (NN, nN) => {
        const eN = !(null === nN || void 0 === nN || !nN.isHolding());
        return function(NN, nN) {
          const eN = NN.find((NN => NN.visible && nN(NN)));
          if (eN) return eN;
          for (var tN = arguments.length, ON = new Array(tN > 2 ? tN - 2 : 0), VN = 2; VN < tN; VN++) ON[VN - 2] = arguments[VN];
          for (const uN of ON) {
            const nN = Xn(NN.filter(uN));
            if (nN) return nN
          }
          return Xn(NN)
        }(NN, (NN => {
          const {
            element: nN
          } = NN;
          return nN.matches(Wn) || null !== nN.querySelector(Wn) || nN.matches(zn)
        }), (NN => "slot" === NN.kind ? eN || null !== NN.idx && !(null === nN || void 0 === nN || !nN.hasItemAt(NN.idx)) : "recipe" === NN.kind || "pending" === NN.kind), (NN => "slot" === NN.kind || "button" === NN.kind))
      };
    class ue {
      constructor() {
        this.set = null, this.observer = new MutationObserver((NN => {
          NN.some((NN => !vn(NN.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = NN => {
          this.scrolled(NN.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const NN = [],
              nN = [];
            let eN = !1;
            const tN = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              ON = new Map,
              VN = new AN(nN);
            for (const rN of document.querySelectorAll(gn)) {
              const fN = Mn(rN);
              eN ||= null !== rN.querySelector(".CreativeCategoryTab");
              for (const eN of rN.querySelectorAll(`${Jn}:first-child`)) {
                const uN = eN.parentElement;
                pn(uN, rN, Dn(fN, uN), tN, NN, nN, VN, ON)
              }
              for (const eN of rN.querySelectorAll(wn)) {
                var uN, KN, HN, FN;
                if (eN.closest(Jn) || eN.closest("[data-pad-ignore]")) continue;
                const dN = null === (uN = eN.parentElement) || void 0 === uN ? void 0 : uN.closest(wn);
                if (dN && rN.contains(dN)) continue;
                const LN = Gn(eN),
                  BN = sn(eN, LN);
                if (-1 === BN) continue;
                const jN = tn(eN.getBoundingClientRect());
                nN.push({
                  element: eN,
                  rect: jN
                });
                const TN = VN.findForParent(eN.parentElement, rN),
                  hN = TN && !ON.has(TN.container) ? TN : null;
                (hN ? On(jN) : Vn(jN, tN)) && NN.push({
                  key: en(eN),
                  rect: jN,
                  panel: Dn(fN, eN),
                  scrollGroup: null !== (KN = null === hN || void 0 === hN ? void 0 : hN.group) && void 0 !== KN ? KN : null,
                  visible: un(jN, tN, null === hN || void 0 === hN ? void 0 : hN.box),
                  clip: null !== (HN = null === hN || void 0 === hN ? void 0 : hN.box) && void 0 !== HN ? HN : null,
                  element: eN,
                  kind: LN,
                  idx: BN,
                  scrollContainer: null !== (FN = null === hN || void 0 === hN ? void 0 : hN.container) && void 0 !== FN ? FN : null
                })
              }
            }
            for (const [rN, dN] of ON) dN.holdsOthers = nN.some((NN => NN.element !== rN && rN.contains(NN.element) && !NN.element.closest(Jn)));
            const fN = new Map;
            for (const rN of NN) fN.set(rN.element, rN);
            return {
              targets: NN,
              byElement: fN,
              hasCategories: eN,
              probes: nN,
              scrollers: ON
            }
          })(), this.observer.disconnect();
          for (const NN of document.querySelectorAll(gn)) this.observer.observe(NN, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(NN) {
        !this.set || NN instanceof Element && ((NN, nN) => {
          const eN = NN.scrollers.get(nN);
          if (!eN || eN.holdsOthers || nN.scrollLeft !== eN.left) return !1;
          const tN = nN.scrollTop - eN.top;
          if (0 === tN) return !0;
          eN.top = nN.scrollTop;
          for (const ON of eN.probes) ON.rect.top -= tN;
          for (const ON of eN.targets) ON.rect.top -= tN, ON.visible = un(ON.rect, eN.viewport, eN.box);
          return !0
        })(this.set, NN) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((NN => {
          return nN = NN.rect, eN = NN.element.getBoundingClientRect(), !(nN.left === eN.left && nN.top === eN.top && nN.width === eN.width && nN.height === eN.height);
          var nN, eN
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ke = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(BN.B.map((NN => [NN, (0, jN.b)(BN.D)]))), this.stickRepeat = new BN.d((0, jN.b)(BN.ab)), this.pageUpTimer = (0, jN.b)(BN.Z), this.pageDownTimer = (0, jN.b)(BN.Z), this.stickGate = new gN, this.pointer = null, this.activePress = null, this.dropLatch = new Sn, this.scroller = new En, this.scrollStickClick = new Pn, this.hover = new an, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new QN, this.targets = new ue, this.hasCategories = !1, this.wasShowing = !1, this.state = kn.e, this.isActive = () => (0, zN.j)(), this.isShowing = () => "inventory" === rN.e.getActiveConsumerName() && (0, LN.m)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, zN.h)()), (0, zN.j)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var NN;
            this.reopenSlotIdx = null !== (NN = this.focused ? Cn(this.focused).idx : null) && void 0 !== NN ? NN : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, zN.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = NN => {
            (0, KN.unstable_batchedUpdates)((() => {
              this.frame(NN)
            }))
          }, this.shouldBlockRealPointer = NN => NN.isTrusted && !(0, hN.r)(NN) && this.isShowing(), this.noteRealPointer = NN => {
            NN instanceof MouseEvent && NN.isTrusted && !(0, hN.r)(NN) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = NN.clientX, this.lastRealPointer.y = NN.clientY)
          }, this.wakePressActs = NN => {
            var nN;
            return NN === (0, fN.h)("inventoryClose") ? !(null !== (nN = (0, zN.h)()) && void 0 !== nN && nN.isHolding()) : !(NN !== (0, fN.h)("inventory") || !te()) || ((0, BN.H)(NN) ? this.isNavButton(NN) : ne.some((nN => (0, fN.h)(nN) === NN)))
          }
        }
        frame(NN) {
          var nN, eN, tN, ON, VN;
          const uN = (0, zN.h)();
          if (!(0, LN.m)()) return void(this.wasShowing && (this.endInteraction(uN), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), NN.wokeDevice && this.focusWakePointer(!(null === uN || void 0 === uN || !uN.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, dN.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const KN = performance.now();
          this.handleNavigation(NN, KN), this.handlePanels(NN), this.handlePaging(NN, KN), this.handleScroll(NN), this.handleButtons(NN, KN, uN), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const HN = this.ensureFocus(),
            FN = this.focusContext(uN);
          this.ring.show(HN);
          const rN = "slot" === FN.kind ? FN.idx : null,
            BN = null !== (nN = null === (eN = FN.actionElement) || void 0 === eN ? void 0 : eN.querySelector(".DoCraftItem")) && void 0 !== nN ? nN : FN.actionElement;
          this.pointer ? (this.hover.sync(uN, rN, BN, ((NN, nN) => {
            const eN = nN ? xn() : 0;
            return {
              clientX: NN.x - eN,
              clientY: NN.y - eN
            }
          })(this.pointer, FN.holding), FN.holding), PN.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: NN.isHeld((0, fN.h)("inventoryPrimary"))
          })) : HN && this.focused && this.hover.sync(uN, rN, BN, ((NN, nN) => {
            if (!nN) return {
              clientX: NN.left + NN.width - 10,
              clientY: NN.top + NN.height / 2 - 10
            };
            const eN = xn();
            return {
              clientX: NN.left + NN.width / 2 - eN,
              clientY: NN.top + NN.height / 2 - eN
            }
          })(HN, FN.holding), FN.holding), this.publishState({
            showing: !0,
            kind: FN.kind,
            holding: FN.holding,
            slotHasItem: FN.slotHasItem,
            pressHints: null !== (tN = null === (ON = FN.press) || void 0 === ON ? void 0 : ON.hints) && void 0 !== tN ? tN : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && In(this.focusTarget),
            openButtonCloses: te(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === FN.kind && !(null === (VN = FN.actionElement) || void 0 === VN || !VN.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(NN) {
          var nN;
          const eN = (0, LN.e)();
          if (!eN) return;
          this.targets.revalidate();
          const tN = this.getTargets().targets;
          this.setFocus(null !== (nN = Rn(eN, tN)) && void 0 !== nN ? nN : NN ? jn(eN, tN, (NN => {
            let {
              rect: nN
            } = NN;
            const tN = Math.max(nN.left - eN.x, 0, eN.x - (nN.left + nN.width)),
              ON = Math.max(nN.top - eN.y, 0, eN.y - (nN.top + nN.height));
            return Math.hypot(tN, ON) <= Math.min(nN.width, nN.height) / 2
          })) : null, !1), "cursor" === (0, dN.i)().inventoryNavigation && (this.pointer = {
            x: eN.x,
            y: eN.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const NN = this.lastRealPointer;
          if (!NN || "keyboardMouse" !== HN.d.get("activeInputDevice")) return;
          const nN = document.elementFromPoint(NN.x, NN.y);
          nN && (0, xN.n)(null, nN, NN)
        }
        endInteraction(NN) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const nN of this.dpadTimers.values()) nN.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(NN), this.ring.hide(), this.releasePointer(), this.publishState(kn.e)
        }
        getTargets() {
          const NN = this.targets.get();
          return this.hasCategories = NN.hasCategories, NN
        }
        currentTarget() {
          var NN;
          return this.focused && null !== (NN = this.getTargets().byElement.get(this.focused)) && void 0 !== NN ? NN : null
        }
        readFocusRect() {
          const NN = this.focused;
          if (null === NN || void 0 === NN || !NN.isConnected || !NN.closest(gn)) return null;
          const nN = NN.getBoundingClientRect();
          return nN.width > 0 && nN.height > 0 ? {
            left: nN.left,
            top: nN.top,
            width: nN.width,
            height: nN.height
          } : null
        }
        ensureFocus() {
          const NN = this.readFocusRect();
          if (NN || this.pointer) return NN;
          const {
            targets: nN,
            byElement: eN
          } = this.getTargets();
          let tN = null,
            ON = !1;
          if (this.lastRect) tN = jn(Kn(this.lastRect), nN);
          else {
            var VN, uN;
            const NN = ((NN, nN) => {
                const eN = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return eN ? Ve(NN.filter((NN => eN.contains(NN.element))), nN) : null
              })(nN, (0, zN.h)()),
              KN = nN.find((NN => null !== NN.idx && NN.idx === this.reopenSlotIdx)),
              HN = document.querySelector(zn);
            ON = null !== NN || void 0 !== KN, tN = null !== (VN = null !== (uN = null !== NN && void 0 !== NN ? NN : KN) && void 0 !== uN ? uN : HN && eN.get(HN)) && void 0 !== VN ? VN : Xn(nN)
          }
          return this.setFocus(tN, ON), this.lastRect
        }
        setFocus(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          NN && (this.focused = NN.element, this.focusTarget = NN, this.panelMemory.set(NN.panel, NN.element), nN && NN.scrollContainer && ((NN, nN) => {
            const eN = NN.getBoundingClientRect(),
              tN = MN(nN),
              ON = nN.scrollTop;
            return eN.top < tN.top ? nN.scrollTop -= tN.top - eN.top : eN.bottom > tN.bottom && (nN.scrollTop += eN.bottom - tN.bottom), nN.scrollTop !== ON
          })(NN.element, NN.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, dN.i)().inventoryNavigation) {
              if (this.lastRect) {
                const NN = Kn(this.lastRect);
                this.pointer = {
                  x: NN.x,
                  y: NN.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const NN = this.lastRect ? Kn(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: NN.x,
            y: NN.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, PN.hide()
        }
        hoverAtPointer() {
          var NN;
          const nN = Rn(this.pointer, this.getTargets().targets);
          this.focusTarget = nN, (null === nN || void 0 === nN ? void 0 : nN.element) !== this.focused && (this.focused = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.element) && void 0 !== NN ? NN : null, nN && (this.panelMemory.set(nN.panel, nN.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(NN, nN) {
          const eN = this.focusTarget,
            tN = eN && (0, dN.i)().cursorMagnetism ? Kn(Tn(eN)) : null;
          this.pointer = JN(this.pointer, {
            stick: NN.leftStick,
            moveDeadzone: (0, dN.i)().moveDeadzone,
            dpad: nN,
            dtMs: NN.dtMs,
            cursorSpeedPercent: (0, dN.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: tN
            }
          })
        }
        move(NN) {
          this.targets.revalidate();
          const nN = this.currentTarget();
          nN && this.setFocus(Bn(nN, this.getTargets().targets, NN))
        }
        step(NN) {
          const nN = this.pointer;
          if (nN && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((NN, nN, eN) => {
            var tN;
            const ON = {
              key: "",
              rect: {
                left: NN.x,
                top: NN.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (tN = Bn(ON, nN, eN)) && void 0 !== tN ? tN : jn(NN, nN)
          })(nN, this.getTargets().targets, NN));
          this.move(NN)
        }
        isNavButton(NN) {
          return !Ne.some((nN => (0, fN.h)(nN) === NN)) && !(NN === (0, fN.h)("inventory") && te())
        }
        handleNavigation(NN, nN) {
          const eN = (0, dN.i)().inventoryNavigation,
            tN = {
              x: 0,
              y: 0
            };
          let ON = null;
          for (const HN of BN.B) {
            const VN = this.isNavButton(HN) && NN.isHeld(HN);
            VN && (tN.x += qn[HN].x, tN.y += qn[HN].y), this.dpadTimers.get(HN).update(VN, nN) && "cursor" !== eN && (ON ??= HN)
          }
          const VN = this.stickGate.update(NN.leftStick, (0, dN.i)().moveDeadzone);
          if (ON && (this.step(ON), this.stickGate.lock()), "slot" !== eN) {
            const nN = ((NN, nN, eN, tN) => "hybrid" !== NN ? "cursor" === NN : !tN && (nN || eN))(eN, null !== this.pointer, VN, null !== ON);
            return nN && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(NN, "cursor" === eN ? tN : {
              x: 0,
              y: 0
            }))
          }
          const uN = (0, BN.j)(NN.leftStick, (0, dN.i)().moveDeadzone),
            KN = this.stickRepeat.update(VN ? (0, BN.bb)(uN) : null, nN);
          KN && this.move(KN)
        }
        applyCategoryPlace() {
          const NN = this.placeAfterCategory;
          if (!NN) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const nN = jn(Kn(NN.rect), this.getTargets().targets, (nN => nN.scrollGroup === NN.scrollGroup));
          this.setFocus(nN, !1)
        }
        applyFocusRequest() {
          const NN = (0, zN.t)();
          NN && (this.targets.invalidate(), this.setFocus((0, zN.d)(this.getTargets().targets, NN)))
        }
        handlePanels(NN) {
          var nN, eN, tN;
          const ON = NN.wasPressed((0, fN.h)("inventoryPanelPrevious")),
            VN = NN.wasPressed((0, fN.h)("inventoryPanelNext"));
          if (!ON && !VN) return;
          const {
            targets: uN
          } = this.getTargets(), KN = (HN = ((NN, nN) => {
            const eN = [];
            for (const ON of NN) ON.visible && !eN.includes(ON.panel) && eN.push(ON.panel);
            const tN = NN => {
              const tN = nN.indexOf(NN);
              return -1 === tN ? nN.length + eN.indexOf(NN) : tN
            };
            return eN.sort(((NN, nN) => tN(NN) - tN(nN)))
          })(uN, bn), FN = null !== (nN = null === (eN = this.focusTarget) || void 0 === eN ? void 0 : eN.panel) && void 0 !== nN ? nN : null, rN = VN ? 1 : -1, 0 === HN.length ? null : HN[Hn(null === FN ? -1 : HN.indexOf(FN), HN.length, rN)]);
          var HN, FN, rN;
          if (null === KN) return;
          const dN = this.panelMemory.get(KN),
            LN = uN.filter((NN => NN.panel === KN)),
            BN = null !== (tN = LN.find((NN => NN.element === dN && NN.visible))) && void 0 !== tN ? tN : Ve(LN, (0, zN.h)());
          this.setFocus(BN)
        }
        handlePaging(NN, nN) {
          const eN = (0, fN.h)("menuPageUp"),
            tN = (0, fN.h)("menuPageDown"),
            ON = this.pageUpTimer.update(NN.isHeld(eN), nN),
            VN = this.pageDownTimer.update(NN.isHeld(tN), nN);
          if (!ON && !VN) return;
          const uN = VN ? 1 : -1;
          if (!NN.wasPressed(VN ? tN : eN) && this.hasCategories) return;
          if ((NN => {
              const nN = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === nN.length) return !1;
              const eN = nN.findIndex((NN => NN.classList.contains("Selected"))),
                tN = nN[Hn(eN, nN.length, NN)];
              return (0, xN.l)(tN, (0, xN.w)(tN)), !0
            })(uN)) {
            var KN, HN;
            this.targets.invalidate();
            const NN = null !== (KN = null === (HN = this.focusTarget) || void 0 === HN ? void 0 : HN.scrollGroup) && void 0 !== KN ? KN : null,
              nN = this.readFocusRect();
            return void(this.placeAfterCategory = null !== NN && nN && !this.pointer ? {
              rect: nN,
              scrollGroup: NN
            } : null)
          }
          const {
            targets: FN
          } = this.getTargets(), rN = this.currentTarget(), dN = rN && In(rN) ? rN : FN.find((NN => In(NN) && NN.visible));
          if (!dN) return;
          const LN = ((NN, nN, eN, tN) => {
            if (null === NN.scrollGroup) return null;
            const ON = Kn(NN.rect),
              VN = ON.x,
              uN = ON.y + ("Down" === eN ? tN : -tN);
            let KN = null,
              HN = 1 / 0;
            for (const FN of nN) {
              if (FN.scrollGroup !== NN.scrollGroup || FN.key === NN.key) continue;
              const nN = Kn(FN.rect);
              if ("Down" === eN ? nN.y <= ON.y : nN.y >= ON.y) continue;
              const tN = Math.hypot(nN.x - VN, nN.y - uN);
              tN < HN && (KN = FN, HN = tN)
            }
            return KN
          })(dN, FN, uN > 0 ? "Down" : "Up", dN.scrollContainer.clientHeight);
          this.setFocus(null !== LN && void 0 !== LN ? LN : dN)
        }
        handleScroll(NN) {
          var nN, eN, tN, ON, VN, uN;
          if (!this.scroller.isScrolling(NN.rightStick)) return void this.scroller.reset();
          const {
            targets: KN
          } = this.getTargets(), HN = this.pointer, FN = !HN && this.focusTarget && In(this.focusTarget) ? this.focusTarget.scrollContainer : null, fN = HN && (null === (nN = KN.find((NN => NN.clip && hn(NN.clip, HN)))) || void 0 === nN ? void 0 : nN.scrollContainer), rN = null !== (eN = null !== (tN = null !== (ON = this.scroller.current()) && void 0 !== ON ? ON : fN) && void 0 !== tN ? tN : FN) && void 0 !== eN ? eN : null === (VN = KN.find(In)) || void 0 === VN ? void 0 : VN.scrollContainer;
          if (!rN || !this.scroller.step(rN, NN.rightStick, NN.dtMs)) return;
          this.targets.scrolled(rN);
          const dN = HN || (null === (uN = this.focusTarget) || void 0 === uN ? void 0 : uN.scrollContainer) !== rN ? null : this.readFocusRect();
          if (!dN) return;
          const LN = MN(rN),
            BN = Kn(dN);
          if (BN.y < LN.top || BN.y > LN.bottom) {
            const NN = this.focusTarget.scrollGroup,
              nN = jn(BN, this.getTargets().targets, (nN => nN.scrollGroup === NN));
            this.setFocus(nN, !1)
          }
        }
        focusContext(NN) {
          const {
            kind: nN,
            idx: eN
          } = this.focused ? Cn(this.focused) : {
            kind: null,
            idx: null
          }, tN = this.focused ? cn(this.focused) : null, ON = tN ? (0, mn.e)(tN) : null;
          return {
            kind: nN,
            idx: eN,
            actionElement: tN,
            press: ON,
            hasPress: null !== ON,
            hasBack: !(null === ON || void 0 === ON || !ON.back),
            holding: NN.isHolding(),
            slotHasItem: null !== eN && NN.hasItemAt(eN)
          }
        }
        handleButtons(NN, nN, eN) {
          var tN, ON;
          if (!this.activePress || NN.isHeld(this.activePress.button) && (tN = this.activePress.target, ON = this.focused, null !== tN.recipe ? yn(ON).recipe === tN.recipe : ON === tN.element) || this.releasePress(), this.scrollStickClick.update(NN.rightStick, nN), !this.handleHotbarPick(NN, eN)) {
            for (const [tN, ON] of An) {
              const VN = (0, fN.h)(ON);
              if (!NN.wasPressed(VN) || "openButton" === tN && !te()) continue;
              if ("RS" === VN && !this.scrollStickClick.allowsClick(nN)) continue;
              const uN = this.focusContext(eN),
                KN = mN(tN, uN);
              KN && this.runIntent(KN, uN, VN, eN)
            }
            this.handleDrop(NN, nN, eN)
          }
        }
        handleHotbarPick(NN, nN) {
          const eN = this.hotbarPick;
          if (!eN) return !1;
          const tN = NN.wasPressed((0, fN.h)("inventoryPrimary")) || NN.wasPressed((0, fN.h)("inventoryHotbarSwap"));
          if (!tN && !NN.wasPressed((0, fN.h)("inventoryClose")) && !nN.isHolding()) return !(NN.wasPressed((0, fN.h)("inventory")) && te());
          const ON = this.focusTarget;
          tN && "hotbar" === (null === ON || void 0 === ON ? void 0 : ON.panel) && null !== ON.idx && ON.idx !== eN.idx && (nN.swapWithHotbar(ON.idx, eN.idx), this.afterAction()), this.hotbarPick = null;
          const VN = eN.element.isConnected ? this.getTargets().byElement.get(eN.element) : void 0;
          return VN && this.setFocus(VN), !0
        }
        startHotbarPick(NN) {
          var nN;
          const {
            targets: eN,
            byElement: tN
          } = this.getTargets(), ON = document.querySelector(zn), VN = null !== (nN = ON && tN.get(ON)) && void 0 !== nN ? nN : eN.find((NN => "hotbar" === NN.panel));
          VN && this.focused && (this.hotbarPick = {
            idx: NN,
            element: this.focused
          }, this.setFocus(VN))
        }
        focusKey() {
          return this.focused ? en(this.focused) : null
        }
        handleDrop(NN, nN, eN) {
          const tN = (0, fN.h)("inventoryDrop");
          if (NN.wasPressed(tN)) {
            const NN = (ON = this.focusContext(eN)).holding ? {
              kind: "held"
            } : "slot" === ON.kind && ON.slotHasItem && null !== ON.idx ? {
              kind: "slot",
              idx: ON.idx
            } : null;
            return void(NN && (this.dropFrom(NN, !1, eN), this.dropLatch.press(NN, this.focusKey(), nN, TN.b[(0, dN.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var ON;
          const VN = this.dropLatch.update(NN.isHeld(tN), this.focusKey(), nN);
          VN && ((NN, nN, eN) => "held" === NN.kind ? nN : !nN && eN(NN.idx))(VN, eN.isHolding(), eN.hasItemAt) && (this.dropFrom(VN, !0, eN), this.afterAction())
        }
        dropFrom(NN, nN, eN) {
          "held" === NN.kind ? eN.dropHeld(nN, this.slotPoint()) : eN.dropSlot(NN.idx, nN)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (NN => {
            const nN = Kn(NN);
            return {
              clientX: nN.x,
              clientY: nN.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(NN, nN, eN, tN) {
          const ON = nN.idx,
            VN = nN.actionElement;
          switch (VN && Oe.has(NN) && (0, hN.w)(VN), NN) {
            case "slotPrimary":
              tN.primary(ON, this.slotPoint());
              break;
            case "slotSecondary":
              tN.secondary(ON, this.slotPoint());
              break;
            case "slotQuickMove":
              tN.quickMove(ON, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(ON);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(nN.press, "pressPrimary" === NN ? "primary" : "secondary", eN);
              break;
            case "click":
              (0, xN.l)(VN, (0, xN.w)(VN));
              break;
            case "openKeyboard":
              (0, xN.F)(VN) && (0, xN.E)(VN);
              break;
            case "pressBack":
              nN.press.back();
              break;
            case "cancel":
              tN.cancel();
              break;
            case "close":
              return this.releasePress(), void tN.close()
          }
          this.afterAction()
        }
        startPress(NN, nN, eN) {
          this.releasePress(), NN.press(nN) && (this.activePress = {
            handlers: NN,
            button: eN,
            target: yn(this.focused)
          })
        }
        releasePress() {
          var NN, nN, eN;
          null === (NN = this.activePress) || void 0 === NN || null === (nN = (eN = NN.handlers).release) || void 0 === nN || nN.call(eN), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(NN) {
          ((NN, nN) => {
            var eN, tN, ON, VN, uN, KN;
            return NN.showing === nN.showing && NN.kind === nN.kind && NN.holding === nN.holding && NN.slotHasItem === nN.slotHasItem && (null === (eN = NN.pressHints) || void 0 === eN ? void 0 : eN.primary) === (null === (tN = nN.pressHints) || void 0 === tN ? void 0 : tN.primary) && (null === (ON = NN.pressHints) || void 0 === ON ? void 0 : ON.secondary) === (null === (VN = nN.pressHints) || void 0 === VN ? void 0 : VN.secondary) && (null === (uN = NN.pressHints) || void 0 === uN ? void 0 : uN.back) === (null === (KN = nN.pressHints) || void 0 === KN ? void 0 : KN.back) && NN.hasCategories === nN.hasCategories && NN.hasList === nN.hasList && NN.openButtonCloses === nN.openButtonCloses && NN.steppingSlots === nN.steppingSlots && NN.hotbarPicking === nN.hotbarPicking && NN.quickMoveToHotbar === nN.quickMoveToHotbar && NN.dropStackHold === nN.dropStackHold
          })(NN, this.state) || (this.state = NN, FN.k.dr(kn.g, NN))
        }
      },
      He = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Fe = eN(11489),
      fe = eN(435),
      re = eN(2004),
      de = eN(10953);
    const Le = "[data-pad-secondary]",
      Be = NN => NN instanceof HTMLElement && (0, qN.q)(NN) && !(0, qN.x)(NN),
      je = NN => {
        const nN = NN.querySelector(Le);
        if (nN && Be(nN)) return nN;
        for (const ON of null !== (eN = null === (tN = NN.parentElement) || void 0 === tN ? void 0 : tN.children) && void 0 !== eN ? eN : []) {
          var eN, tN;
          if (ON !== NN && ON.matches(Le) && Be(ON)) return ON
        }
        return null
      },
      Te = (NN, nN, eN, tN) => Math.max(0, Math.max(NN, eN) - Math.min(nN, tN)),
      he = (NN, nN, eN, tN) => Math.max(0, Math.min(nN, tN) - Math.max(NN, eN)),
      Re = (NN, nN, eN) => {
        const tN = (NN.left + NN.right) / 2,
          ON = (NN.top + NN.bottom) / 2,
          VN = (nN.left + nN.right) / 2,
          uN = (nN.top + nN.bottom) / 2;
        if ("Left" === eN || "Right" === eN) {
          const KN = "Right" === eN ? 1 : -1;
          return {
            forwardGap: "Right" === eN ? nN.left - NN.right : NN.left - nN.right,
            centreForward: (VN - tN) * KN,
            sidewaysGap: Te(NN.top, NN.bottom, nN.top, nN.bottom),
            sidewaysOverlap: he(NN.top, NN.bottom, nN.top, nN.bottom),
            centreSideways: Math.abs(uN - ON),
            startSideways: Math.abs(nN.top - NN.top),
            fromSidewaysSize: NN.bottom - NN.top,
            toSidewaysSize: nN.bottom - nN.top,
            toLength: nN.right - nN.left
          }
        }
        const KN = "Down" === eN ? 1 : -1;
        return {
          forwardGap: "Down" === eN ? nN.top - NN.bottom : NN.top - nN.bottom,
          centreForward: (uN - ON) * KN,
          sidewaysGap: Te(NN.left, NN.right, nN.left, nN.right),
          sidewaysOverlap: he(NN.left, NN.right, nN.left, nN.right),
          centreSideways: Math.abs(VN - tN),
          startSideways: Math.abs(nN.left - NN.left),
          fromSidewaysSize: NN.right - NN.left,
          toSidewaysSize: nN.right - nN.left,
          toLength: nN.bottom - nN.top
        }
      },
      Xe = NN => NN.centreForward > .5 && NN.forwardGap >= -NN.toLength / 2,
      Ye = NN => {
        const nN = NN.sidewaysOverlap > 0 ? 0 : 2 * NN.fromSidewaysSize,
          eN = NN.fromSidewaysSize > 1.5 * NN.toSidewaysSize ? NN.startSideways : NN.centreSideways;
        return Math.max(0, NN.forwardGap) + 3 * NN.sidewaysGap + nN + .1 * eN
      },
      ge = (NN, nN) => he(NN.top, NN.bottom, nN.top, nN.bottom) > 0 || nN.bottom - nN.top > nN.right - nN.left,
      Je = (NN, nN, eN, tN, ON, VN) => {
        const uN = ON ? we(NN, nN, eN, ON) : new Set,
          KN = be(NN, nN, eN, uN);
        return KN < 0 && uN.size > 0 && VN ? ie(NN, nN, eN, VN) : tN && KN >= 0 ? Ze(NN, nN, eN, tN, KN, uN) : KN
      },
      ie = (NN, nN, eN, tN) => {
        const ON = new Set,
          VN = be(NN, nN, "Up", ON) >= 0,
          uN = be(NN, nN, "Down", ON) >= 0,
          KN = new Set;
        return nN.forEach(((nN, eN) => {
          const ON = nN.top + nN.bottom < NN.top + NN.bottom;
          tN[eN] && !(ON ? VN : uN) || KN.add(eN)
        })), be(NN, nN, eN, KN)
      },
      we = (NN, nN, eN, tN) => {
        const ON = new Set;
        return "Left" !== eN && "Right" !== eN || nN.forEach(((nN, eN) => {
          tN[eN] && he(NN.top, NN.bottom, nN.top, nN.bottom) <= 0 && ON.add(eN)
        })), ON
      },
      Ze = (NN, nN, eN, tN, ON, VN) => {
        const uN = Re(NN, nN[ON], eN).forwardGap;
        let KN = ON,
          HN = tN[ON],
          FN = 1 / 0;
        return nN.forEach(((nN, fN) => {
          const rN = tN[fN];
          if (VN.has(fN) || rN < HN || rN === HN && KN === ON) return;
          const dN = Re(NN, nN, eN);
          if (!Xe(dN) || dN.forwardGap < 0 || dN.forwardGap >= uN) return;
          const LN = Ye(dN);
          (rN > HN || LN < FN) && (KN = fN, HN = rN, FN = LN)
        })), KN
      },
      be = (NN, nN, eN, tN) => {
        let ON = -1,
          VN = 1 / 0;
        if (nN.forEach(((nN, uN) => {
            const KN = ((NN, nN, eN) => {
              const tN = Re(NN, nN, eN);
              if (!Xe(tN)) return null;
              const ON = Math.max(0, tN.forwardGap);
              return tN.sidewaysOverlap <= 0 && tN.sidewaysGap > 2 * (ON + 1) ? null : Ye(tN)
            })(NN, nN, eN);
            null !== KN && KN < VN && !tN.has(uN) && (VN = KN, ON = uN)
          })), ON < 0) return -1;
        const uN = nN[ON],
          KN = Re(NN, uN, eN).forwardGap;
        let HN = KN,
          FN = ON;
        return nN.forEach(((nN, VN) => {
          if (VN === ON || tN.has(VN) || !((NN, nN, eN) => {
              const tN = "Left" === eN || "Right" === eN,
                ON = tN ? he(NN.top, NN.bottom, nN.top, nN.bottom) : he(NN.left, NN.right, nN.left, nN.right),
                VN = tN ? Math.min(NN.bottom - NN.top, nN.bottom - nN.top) : Math.min(NN.right - NN.left, nN.right - nN.left);
              return ON > 0 && ON >= VN / 2
            })(nN, uN, eN)) return;
          const fN = Re(NN, nN, eN);
          Xe(fN) && fN.forwardGap + fN.toLength <= KN + 1 && fN.forwardGap < HN && (HN = fN.forwardGap, FN = VN)
        })), FN
      },
      Ge = (NN, nN) => {
        let eN = -1,
          tN = 1 / 0;
        return nN.forEach(((nN, ON) => {
          const VN = Math.max(nN.left - NN.x, 0, NN.x - nN.right),
            uN = Math.max(nN.top - NN.y, 0, NN.y - nN.bottom),
            KN = Math.hypot(VN, uN);
          KN < tN && (tN = KN, eN = ON)
        })), eN
      },
      se = (NN, nN) => {
        const eN = Math.min(NN.bottom - NN.top, nN.bottom - nN.top) / 2;
        return Math.abs(NN.top - nN.top) > eN ? NN.top - nN.top : NN.left - nN.left
      },
      ce = NN => {
        let nN = -1;
        for (let eN = 0; eN < NN.length; eN++)(nN < 0 || se(NN[eN], NN[nN]) < 0) && (nN = eN);
        return nN
      };
    var oe = eN(2094),
      ye = eN(11498),
      Ce = eN(11502);
    const Me = NN => {
        if ("death" !== NN || "inGame" !== HN.d.get("gameState") || "off" === (0, dN.i)().quickChat || null === (0, oe.b)()) return !1;
        const nN = (0, fN.h)("chat");
        return nN !== (0, fN.h)("menuConfirm") && nN !== (0, fN.h)("menuBack")
      },
      De = new ye.c;
    var pe = eN(6143),
      ve = eN(11504),
      Ie = eN(11509);
    const Se = NN => {
        let nN = null;
        for (const eN of NN.querySelectorAll("[data-pad-tabs]"))(0, qN.q)(eN) && (!nN || Number(eN.dataset.padTabs) < Number(nN.dataset.padTabs)) && (nN = eN);
        return nN
      },
      ke = (NN, nN, eN, tN) => {
        NN.focusWhenFound((() => {
          const ON = NN.pickInitial(nN);
          if (ON && !eN.has(ON) && (null === tN || void 0 === tN || !tN.contains(ON))) return ON;
          const VN = ((NN, nN) => {
              const eN = nN => NN.getEnabledCandidates(nN).filter((NN => !NN.closest("[data-pad-tabs]")));
              for (const tN of (0, qN.i)(nN)) {
                const NN = eN(tN);
                if (NN.length > 0) return NN
              }
              return eN(nN)
            })(NN, nN).filter((NN => !eN.has(NN))),
            uN = ce(VN.map((NN => NN.getBoundingClientRect())));
          return uN >= 0 ? VN[uN] : null
        }), 3e3)
      },
      Ue = (NN, nN, eN, tN) => {
        var ON;
        const VN = ((NN, nN) => {
          if (0 === NN.length) return null;
          const eN = NN.findIndex((NN => "true" === NN.dataset.padSelected));
          return eN < 0 ? nN > 0 ? NN[0] : NN[NN.length - 1] : NN[(eN + nN + NN.length) % NN.length]
        })([...eN.querySelectorAll("[data-pad-tab]")].filter((NN => (0, qN.q)(NN) && !(0, qN.x)(NN))), tN);
        if (!VN) return;
        const uN = null !== (ON = null === NN || void 0 === NN ? void 0 : NN.getFocused()) && void 0 !== ON ? ON : null,
          KN = !(null === uN || void 0 === uN || !uN.isConnected) && eN.contains(uN),
          HN = NN && !KN ? new Set(NN.getEnabledCandidates(nN)) : null;
        (0, xN.c)(VN), NN && (HN ? ke(NN, nN, HN, eN) : NN.setFocus(VN, {
          byUser: !0
        }))
      },
      Qe = NN => {
        var nN;
        const eN = MN(null !== (nN = GN(NN, "x")) && void 0 !== nN ? nN : NN),
          tN = (0, qN.e)(NN).filter((NN => !(0, qN.x)(NN))),
          ON = tN.filter((NN => DN(NN.getBoundingClientRect(), eN)));
        return (ON.length > 0 ? ON : tN).sort(((NN, nN) => se(NN.getBoundingClientRect(), nN.getBoundingClientRect())))
      },
      le = (NN, nN, eN) => {
        const tN = [...nN.querySelectorAll("[data-pad-row]")].filter(qN.q),
          ON = NN.getFocused(),
          VN = ON ? tN.findIndex((NN => NN.contains(ON))) : -1;
        let uN = 0,
          KN = eN > 0 ? 0 : tN.length - 1;
        if (VN >= 0 && ON) uN = Math.max(0, Qe(tN[VN]).indexOf(ON)), KN = VN + eN;
        else if (ON) {
          const NN = ON.getBoundingClientRect(),
            nN = tN.map((nN => {
              const tN = nN.getBoundingClientRect();
              return eN > 0 ? tN.top >= NN.top : tN.bottom <= NN.bottom
            }));
          KN = eN > 0 ? nN.indexOf(!0) : nN.lastIndexOf(!0)
        }
        for (let HN = KN; HN >= 0 && HN < tN.length; HN += eN) {
          const nN = Qe(tN[HN]);
          if (nN.length > 0) return void NN.setFocus(nN[Math.min(uN, nN.length - 1)], {
            byUser: !0
          })
        }
      },
      xe = (NN, nN, eN) => {
        var tN, ON;
        const VN = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.getFocused()) && void 0 !== tN ? tN : null,
          uN = null !== VN && void 0 !== VN && VN.closest("[data-pad-row]") ? "x" : "y",
          KN = null !== (ON = VN ? GN(VN, uN, nN) : null) && void 0 !== ON ? ON : cN(nN, uN);
        if (!KN) return;
        const HN = VN ? (0, xN.w)(VN) : null;
        if (CN(KN, uN, eN * ("y" === uN ? KN.clientHeight : KN.clientWidth) * .85), !NN || !HN) return;
        const FN = MN(KN),
          fN = NN.getEnabledCandidates(nN).filter((NN => KN.contains(NN) && DN(NN.getBoundingClientRect(), FN))),
          rN = Ge(HN, fN.map((NN => NN.getBoundingClientRect())));
        rN >= 0 && NN.setFocus(fN[rN], {
          scroll: !1,
          byUser: !0
        })
      };
    let ae = null;
    const Pe = (NN, nN) => {
        var eN, tN;
        const ON = nN.querySelector("[data-pad-friends-column]"),
          VN = NN.getFocused();
        if (!ON || !VN || !ON.contains(VN)) return !1;
        const uN = NN.getEnabledCandidates(nN).filter((NN => !ON.contains(NN))),
          KN = Ge((0, xN.w)(VN), uN.map((NN => NN.getBoundingClientRect()))),
          HN = null === (eN = ae) || void 0 === eN ? void 0 : eN.deref();
        return NN.setFocus(null !== HN && void 0 !== HN && HN.isConnected ? HN : null !== (tN = uN[KN]) && void 0 !== tN ? tN : null, {
          byUser: !0
        }), !0
      },
      Ee = NN => {
        const nN = (0, fN.h)(NN);
        return (0, BN.H)(nN) || de.t.some((NN => (0, fN.h)(NN) === nN)) ? null : nN
      },
      me = (NN, nN) => {
        const eN = Ee(nN);
        return null !== eN && NN.wasPressed(eN)
      },
      We = function(NN, nN, eN) {
        let tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ON = (NN => {
            var nN, eN;
            return null !== (nN = null === (eN = Se(NN)) || void 0 === eN ? void 0 : eN.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== nN ? nN : null
          })(nN),
          VN = NN && ON ? new Set(NN.getEnabledCandidates(nN)) : null;
        (0, Fe.d)(), eN === fe.o.SETTINGS && (0, re.n)(HN.d.get("openEverythingMenuName")) ? HN.d.set({
          openEverythingMenuName: eN
        }) : (0, re.S)((0, Ie.c)("padMenuShortcut"), eN, tN), NN && VN && ON && ke(NN, nN, VN, ON.closest("[data-pad-tabs]"))
      },
      ze = NN => null !== NN.closest(".Dropdown-root") || null !== NN.querySelector(".Dropdown-root.is-open"),
      qe = NN => null !== (0, ve.d)() && "popup" !== NN.layer.kind && !Se(NN.root) && !ze(NN.root),
      Ae = (0, jN.b)(BN.Z),
      Nt = (0, jN.b)(BN.Z),
      nt = (NN, nN, eN) => {
        if (((NN, nN) => {
            const eN = (0, fN.h)("chat");
            return Me(nN) && NN.isHeld(eN) ? "hold" === De.update(NN.wasPressed(eN), NN.isHeld(eN), performance.now(), TN.b[(0, dN.i)().tapHoldTime].wheelMs) && (rN.e.consumeButton(eN), FN.k.dr(Ce.r), !0) : (De.release(), !1)
          })(nN, eN.layer.kind)) return !0;
        const tN = eN.root;
        for (const [uN, KN] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (nN.wasPressed((0, fN.h)(uN))) {
            const nN = ze(tN) ? null : Se(tN);
            if (nN) Ue(NN, tN, nN, KN);
            else if (qe(eN)) {
              var ON;
              const nN = NN ? new Set(NN.getEnabledCandidates(tN)) : null;
              null !== (ON = (0, ve.d)()) && void 0 !== ON && ON(KN) && NN && nN && ke(NN, tN, nN, null)
            } else NN && le(NN, tN, KN);
            return !0
          } for (const [uN, KN, HN] of [
            ["menuPageUp", -1, Ae],
            ["menuPageDown", 1, Nt]
          ]) {
          const eN = (0, fN.h)(uN);
          if (nN.wasPressed(eN) && HN.reset(), HN.update(nN.isHeld(eN), performance.now())) return xe(NN, tN, KN), !0
        }
        const VN = "popup" === eN.layer.kind;
        return me(nN, "pause") ? (VN || (0, re.v)() && "menu" !== eN.layer.kind || We(NN, tN, (0, re.v)() ? fe.o.SETTINGS : (0, pe.c)()), !0) : !!me(nN, "leaderboard") && ("home" === eN.layer.kind ? (NN => {
          const nN = [...NN.querySelectorAll("[data-pad-notifications]")].find(qN.q);
          nN && (0, xN.c)(nN)
        })(tN) : VN || We(NN, tN, fe.o.LOBBY_LEADERBOARD, "inGame" === HN.d.get("gameState")), !0)
      },
      et = (NN, nN, eN) => {
        if (nt(NN, nN, eN)) return !0;
        const tN = "home" === eN.layer.kind;
        if (nN.wasPressed((0, fN.h)("menuSecondary"))) {
          const nN = NN.getFocused(),
            ON = nN ? je(nN) : null;
          if (ON) return (0, xN.c)(ON), !0;
          if (tN) {
            const nN = eN.root.querySelector("[data-pad-search] input");
            return nN && (0, qN.u)(nN, eN.root) ? (NN.setFocus(nN, {
              byUser: !0
            }), (0, xN.c)(nN)) : HN.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!tN || !me(nN, "inventory")) && (((NN, nN) => {
          var eN, tN;
          const ON = nN.querySelector("[data-pad-friends-column]");
          if (!ON || !(0, qN.q)(ON)) return void(0, re.S)((0, Ie.c)("padMenuShortcut"), fe.o.SOCIAL);
          if (Pe(NN, nN)) return;
          const VN = null !== (eN = null === (tN = ON.querySelector("[data-pad-friends-start]")) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : -1 / 0,
            uN = NN.getEnabledCandidates(ON),
            KN = uN.filter((NN => NN.getBoundingClientRect().top >= VN)),
            HN = KN.length > 0 ? KN : uN,
            FN = ce(HN.map((NN => NN.getBoundingClientRect())));
          NN.setFocus(FN >= 0 ? HN[FN] : null, {
            byUser: !0
          })
        })(NN, eN.root), !0)
      },
      tt = NN => {
        var nN, eN, tN;
        const ON = (0, xN.y)(NN);
        if (null !== ON) return ON;
        const VN = (null !== (nN = null !== (eN = null !== (tN = NN.getAttribute("aria-label")) && void 0 !== tN ? tN : NN.getAttribute("title")) && void 0 !== eN ? eN : NN.textContent) && void 0 !== nN ? nN : "").replace(/\s+/g, " ").trim();
        return VN ? `${NN.tagName}:${VN.slice(0,100)}` : null
      };
    class Ot {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(NN) {
        const nN = this.history.indexOf(NN);
        if (nN >= 0) {
          for (const NN of this.history.splice(nN + 1)) this.remembered.delete(NN);
          return !0
        }
        return this.remembered.delete(NN), this.history.push(NN), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(NN) {
        this.remembered.delete(NN);
        const nN = this.history.indexOf(NN);
        nN >= 0 && this.history.splice(nN, 1)
      }
      remember(NN, nN, eN, tN) {
        const ON = tt(nN),
          VN = (0, xN.y)(nN),
          uN = null !== VN && ((NN, nN) => {
            let eN = 0;
            for (const tN of NN.querySelectorAll("[data-pad-key], [href]"))
              if ((tN.getAttribute("data-pad-key") === nN || tN.getAttribute("href") === nN) && (eN++, eN > 1)) return !0;
            return !1
          })(eN, VN) ? Math.max(0, this.twins(tN(), VN).indexOf(nN)) : 0;
        this.remembered.set(NN, {
          element: new WeakRef(nN),
          identity: ON,
          ordinal: uN
        })
      }
      has(NN) {
        return this.remembered.has(NN)
      }
      recall(NN, nN) {
        var eN, tN;
        const ON = this.remembered.get(NN);
        if (!ON) return null;
        const VN = ON.element.deref();
        if (VN && nN.includes(VN)) return VN;
        if (null === ON.identity) return null;
        const uN = this.twins(nN, ON.identity);
        return null !== (eN = null !== (tN = uN[ON.ordinal]) && void 0 !== tN ? tN : uN[0]) && void 0 !== eN ? eN : null
      }
      twins(NN, nN) {
        return NN.filter((NN => tt(NN) === nN))
      }
    }
    var Vt = eN(1507);
    const ut = NN => {
        const nN = [];
        let eN = NN;
        for (; eN && eN !== document.body;) {
          const NN = getComputedStyle(eN).zIndex;
          "auto" !== NN && nN.push(Number(NN) || 0), eN = eN.parentElement
        }
        return nN.reverse()
      },
      Kt = (NN, nN) => {
        const eN = ((NN, nN) => {
          const eN = Math.max(NN.length, nN.length);
          for (let VN = 0; VN < eN; VN++) {
            var tN, ON;
            const eN = (null !== (tN = NN[VN]) && void 0 !== tN ? tN : 0) - (null !== (ON = nN[VN]) && void 0 !== ON ? ON : 0);
            if (0 !== eN) return eN
          }
          return 0
        })(ut(NN), ut(nN));
        if (0 !== eN) return eN > 0;
        if (NN.contains(nN)) return !1;
        if (nN.contains(NN)) return !0;
        const tN = NN.compareDocumentPosition(nN);
        return !!(tN & Node.DOCUMENT_POSITION_PRECEDING) || !(tN & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Ht = (NN, nN) => {
        var eN;
        return null !== (eN = Kt(NN.root, nN.root)) && void 0 !== eN ? eN : NN.order > nN.order
      },
      Ft = (NN, nN) => nN.some((nN => !nN.contains(NN) && !NN.contains(nN) && !0 === Kt(nN, NN)));
    let ft = null,
      rt = null,
      dt = -1;
    const Lt = () => {
        var NN;
        const nN = null === (NN = document.timeline) || void 0 === NN ? void 0 : NN.currentTime,
          eN = "number" === typeof nN ? nN : null;
        if (null !== eN && eN === rt && dt === (0, Vt.b)()) return ft;
        let tN = null;
        const ON = [],
          VN = [...document.querySelectorAll("[data-pad-covers]")].filter(qN.q);
        for (const uN of (0, Vt.c)()) {
          const NN = uN.getRoot(),
            nN = !!NN && (0, qN.q)(NN) && !Ft(NN, VN);
          if (uN.shown && !nN && ON.push(uN), uN.shown = nN, !NN || !nN) continue;
          const eN = {
            layer: uN,
            root: NN,
            order: uN.order
          };
          tN && !Ht(eN, tN) || (tN = eN)
        }
        ft = tN, rt = eN, dt = (0, Vt.b)();
        for (const uN of ON)(0, Vt.f)(uN);
        return ft
      },
      Bt = () => {
        const NN = Lt();
        return !(null === NN || void 0 === NN || !NN.layer.close) && (NN.layer.close(), rt = null, !0)
      },
      jt = () => {
        var NN, nN;
        return null !== (NN = null === (nN = Lt()) || void 0 === nN ? void 0 : nN.root) && void 0 !== NN ? NN : null
      },
      Tt = NN => NN ? {
        ...NN,
        root: jt()
      } : null;
    let ht = null,
      Rt = null,
      Xt = (0, dN.i)().menuNavigation,
      Yt = null;
    const gt = new gN;
    let Jt = null;
    FN.k.subscribe(dN.e, (() => {
      const NN = (0, dN.i)().menuNavigation;
      NN !== Xt && (Xt = NN, ht = null, Rt = null)
    }));
    const it = () => {
        var NN;
        return null !== (NN = ht) && void 0 !== NN ? NN : (0, dN.i)().menuNavigation
      },
      wt = NN => {
        if (st()) {
          if (Yt = Tt(NN), "hybrid" === it()) return gt.lock(), void(Rt = Rt ? null : jt());
          ht = "focus" === it() ? "cursor" : "focus"
        }
      },
      Zt = () => {
        const NN = Yt;
        return Yt = null, NN
      };
    let bt = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Gt = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eN = bt.root === NN,
          tN = eN ? bt.firstSeenMs : nN,
          ON = bt.has || nN - tN > 1e3;
        return (!eN || !ON || nN - bt.atMs > 250) && (bt = {
          root: NN,
          firstSeenMs: tN,
          atMs: nN,
          has: (0, qN.j)(NN)
        }), bt.has
      },
      st = () => {
        const NN = jt();
        return null !== NN && Gt(NN)
      },
      ct = () => {
        const NN = Lt();
        return Rt && (null === NN || void 0 === NN ? void 0 : NN.root) !== Rt && (Rt = null), (NN => {
          let {
            mode: nN,
            hasLayer: eN,
            hasCandidates: tN,
            hybridCursorEngaged: ON
          } = NN;
          return eN ? "cursor" !== nN && tN() ? "hybrid" === nN && ON ? "cursor" : "focus" : "cursor" : null
        })({
          mode: it(),
          hasLayer: null !== NN,
          hasCandidates: () => null !== NN && Gt(NN.root),
          hybridCursorEngaged: null !== Rt
        })
      },
      ot = () => "hybrid" === it() && st(),
      yt = "pad-focused";
    var Ct = eN(6505),
      Mt = eN(7447);
    const Dt = "[data-pad-destructive]",
      pt = `${Dt}, [data-pad-back]`,
      vt = NN => ({
        rect: NN.getBoundingClientRect(),
        destructive: NN.matches(Dt),
        closes: null !== NN.closest("[data-pad-close-button]"),
        unavailable: NN.matches("[data-pad-unavailable]")
      }),
      It = NN => {
        let {
          destructive: nN,
          closes: eN,
          unavailable: tN
        } = NN;
        return nN ? eN ? 2 : 3 : tN ? 1 : 0
      },
      St = NN => {
        let nN = -1;
        for (let eN = 0; eN < NN.length; eN++) {
          if (nN < 0) {
            nN = eN;
            continue
          }
          const tN = NN[eN],
            ON = NN[nN];
          It(tN) === It(ON) ? se(tN.rect, ON.rect) < 0 && (nN = eN) : It(tN) < It(ON) && (nN = eN)
        }
        return nN
      },
      kt = "[data-pad-tabs]",
      Ut = "[data-pad-tab]",
      Qt = (NN, nN) => {
        const eN = NN.querySelector(`${Ut}[data-pad-selected='true']`);
        return eN && nN.includes(eN) ? eN : null
      },
      lt = (NN, nN) => {
        let eN = nN;
        for (let tN = nN.parentElement; tN && !tN.contains(NN); tN = tN.parentElement) eN = tN;
        return eN
      };
    class xt {
      constructor() {
        this.contentReturn = null
      }
      redirect(NN, nN, eN, tN) {
        var ON, VN;
        const uN = NN.closest(kt),
          KN = nN.closest(kt);
        var HN;
        if (KN && KN !== uN) return uN || (this.contentReturn = new WeakRef(NN)), null !== (HN = Qt(KN, eN)) && void 0 !== HN ? HN : nN;
        if (!uN || KN) return nN;
        const FN = lt(NN, nN),
          fN = null === (ON = this.contentReturn) || void 0 === ON ? void 0 : ON.deref();
        return fN && FN.contains(fN) && eN.includes(fN) ? fN : null !== (VN = this.pickRegionStart(FN, GN(nN, "y", tN), eN)) && void 0 !== VN ? VN : nN
      }
      findTabContent(NN, nN, eN) {
        const tN = NN.closest(kt);
        if (!tN || !NN.matches(Ut) || tN.contains(nN)) return null;
        const ON = nN.closest(kt);
        if (ON && Number(ON.dataset.padTabs) <= Number(tN.dataset.padTabs)) return null;
        const VN = lt(NN, nN);
        return eN.some((NN => VN.contains(NN) && !NN.closest(pt))) || !nN.closest(pt) ? VN : null
      }
      pickContentStart(NN, nN, eN) {
        return this.contentReturn = null, this.pickRegionStart(NN, GN(NN, "y", eN), nN)
      }
      pickReplacedContentStart(NN, nN, eN, tN) {
        if (!nN.contains(NN)) return null;
        const ON = lt(nN, NN),
          VN = eN.filter((NN => nN.contains(NN) && !ON.contains(NN) && !NN.closest(pt)));
        return 0 === VN.length ? null : (this.contentReturn = null, this.pickRegionStart(nN, GN(VN[0], "y", tN), VN))
      }
      backToStrip(NN, nN, eN) {
        if (NN.closest(kt)) return null;
        const tN = Se(eN);
        for (const ON of eN.querySelectorAll(kt)) {
          if (Number(ON.dataset.padTabs) <= 1 || ON === tN) continue;
          const VN = Qt(ON, nN),
            uN = VN ? lt(NN, ON).parentElement : null;
          if (VN && uN && uN !== eN && eN.contains(uN)) return this.contentReturn = new WeakRef(NN), VN
        }
        return null
      }
      pickRegionStart(NN, nN, eN) {
        const tN = MN(nN),
          ON = NN => {
            const nN = eN.filter((nN => NN.contains(nN) && !nN.closest(kt) && DN(nN.getBoundingClientRect(), tN))),
              ON = St(nN.map(vt));
            return ON >= 0 ? nN[ON] : null
          };
        for (const VN of (0, qN.i)(NN)) {
          const NN = ON(VN);
          if (NN) return NN
        }
        for (const VN of NN.querySelectorAll(kt)) {
          const NN = Qt(VN, eN);
          if (NN) return NN
        }
        return ON(NN)
      }
    }
    const Pt = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Et = ".Dropdown-root.is-open > .Dropdown-menu",
      mt = "[data-pad-no-step-in]",
      Wt = "[data-pad-tabs]",
      zt = "[data-pad-press-area]",
      qt = NN => {
        let nN = NN;
        for (let eN = 0; nN && eN <= 4; eN++, nN = nN.parentElement) {
          const eN = nN.querySelector(".CircleInfo");
          if (eN) return nN === NN || nN.querySelectorAll(qN.c).length <= 1 ? eN : null;
          if (nN !== NN && nN.querySelectorAll(qN.c).length > 1) return null
        }
        return null
      },
      At = (NN, nN, eN) => {
        (0, xN.n)(NN, nN, eN);
        const tN = null !== NN && void 0 !== NN && NN.isConnected ? qt(NN) : null,
          ON = qt(nN);
        tN !== ON && (0, xN.n)(tN, ON, ON ? (0, xN.w)(ON) : eN, {
          leaveBelow: NN,
          enterBelow: nN
        })
      },
      NO = NN => NN.getBoundingClientRect(),
      nO = (NN, nN, eN) => {
        const tN = new Set(eN);
        for (let ON = NN; ON; ON = ON === nN ? null : ON.parentElement)
          if (tN.has(ON)) return ON;
        return null
      },
      eO = (NN, nN) => !NN.root || NN.root === nN || nN.matches(Et) && NN.root.contains(nN);
    const tO = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Ot, this.tabStripNav = new xt, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, jN.b)(BN.v), this.dpadRepeats = new Map(BN.B.map((NN => [NN, (0, jN.b)(BN.D)]))), this.stickRepeat = new BN.d((0, jN.b)(BN.ab)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const NN = rN.e.register({
            name: "focus",
            isActive: () => (0, LN.m)() && "focus" === ct(),
            onFrame: NN => {
              this.onFrame(NN)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: NN => (0, rN.f)(NN) || NN === (0, fN.h)("menuConfirm") && (0, xN.B)((0, LN.e)())
          }),
          nN = (0, Vt.g)((NN => {
            const nN = (0, Vt.m)(NN);
            null === NN.memoryKey && this.memory.forget(nN), nN === this.layerKey && (this.layerKey = null)
          }));
        let eN = -1 / 0;
        const tN = uN.f.onFrame((NN => {
            (0, LN.m)() || NN.timestampMs - eN < 100 || (eN = NN.timestampMs, Lt())
          })),
          ON = NN => {
            NN.isTrusted && NN.target instanceof Element && uN.f.getActivePad() && this.noteChosenStop(NN.target)
          };
        return document.addEventListener("click", ON, !0), () => {
          NN(), nN(), tN(), document.removeEventListener("click", ON, !0), this.deactivate()
        }
      }
      noteChosenStop(NN) {
        var nN, eN;
        const tN = Lt();
        if (!tN || !tN.root.contains(NN)) return;
        const ON = null !== (nN = null === (eN = NN.closest(".Dropdown-root")) || void 0 === eN ? void 0 : eN.querySelector(".Dropdown-control")) && void 0 !== nN ? nN : NN,
          VN = nO(ON, tN.root, this.getEnabledCandidates(tN.root));
        if (!VN) return;
        const uN = (0, Vt.m)(tN.layer);
        uN === this.layerKey && tN.root === this.layerRoot || this.beginLayer(tN, uN), this.wasActive ? this.setFocus(VN, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = VN, this.lastFocusedCentre = (0, xN.w)(VN), this.rememberFocus(VN), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
      deactivate() {
        var NN;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const NN of this.dpadRepeats.values()) NN.reset();
          this.stickRepeat.reset(), null !== (NN = this.focused) && void 0 !== NN && NN.isConnected && At(this.focused, null, (0, xN.w)(this.focused)), this.notify()
        }
      }
      setFocus(NN) {
        var nN;
        let {
          scroll: eN = !0,
          byUser: tN = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tN && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), NN === this.focused) return;
        const ON = null !== (nN = this.focused) && void 0 !== nN && nN.isConnected ? this.focused : null;
        if (this.focused = NN, NN) {
          eN && (NN.classList.add(yt), NN.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), tN && ((NN, nN) => {
            const eN = nN.closest("[data-pad-friends-column]");
            eN && NN && !eN.contains(NN) && (ae = new WeakRef(NN))
          })(ON, NN);
          const nN = (0, xN.w)(NN);
          this.lastFocusedCentre = nN, this.movedInLayer && this.rememberFocus(NN), At(ON, NN, nN), "false" === NN.getAttribute("aria-pressed") && NN.closest("[data-pad-select-on-focus]") && (0, xN.c)(NN)
        } else ON && At(ON, null, (0, xN.w)(ON));
        this.notify()
      }
      rememberFocus(NN) {
        const nN = this.layerRoot;
        this.layerKey && nN && this.memory.remember(this.layerKey, NN, nN, (() => this.getEnabledCandidates(nN)))
      }
      noteCursorActivation(NN) {
        const nN = Lt();
        if (!nN || !nN.root.contains(NN)) return;
        const eN = this.getEnabledCandidates(nN.root),
          tN = new Set(eN);
        let ON = NN;
        for (; ON && !tN.has(ON);) ON = ON === nN.root ? null : ON.parentElement;
        if (!(ON instanceof HTMLElement)) return;
        const VN = (0, Vt.m)(nN.layer);
        this.memory.enter(VN), this.memory.remember(VN, ON, nN.root, (() => eN))
      }
      notePageEnteredByCursor(NN) {
        return this.memory.enter(NN)
      }
      recallStop(NN, nN) {
        return this.findRemembered(NN, nN)
      }
      focusWhenFound(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: NN,
          untilMs: performance.now() + nN,
          holdWhile: eN
        }
      }
      getEnabledCandidates(NN) {
        return (0, qN.e)(NN).filter((NN => !(0, qN.x)(NN)))
      }
      onFrame(NN) {
        var nN;
        const eN = Lt();
        if (!eN) return;
        const tN = null !== (nN = this.findOpenDropdown(eN)) && void 0 !== nN ? nN : eN,
          ON = performance.now(),
          VN = (0, Vt.m)(tN.layer);
        if (VN !== this.layerKey || tN.root !== this.layerRoot) {
          const nN = this.focused;
          if (null !== this.layerKey && tN.root === this.layerRoot && nN && (0, qN.u)(nN, tN.root)) this.continueLayer(VN, nN), this.wasActive || this.resume(tN.root, ON);
          else {
            const nN = !this.wasActive && !NN.wokeDevice,
              uN = "death" === this.layerKind || nN,
              KN = this.enterLayer(tN, VN);
            "popup" !== tN.layer.kind || tN !== eN || KN ? "menu" === tN.layer.kind && uN && "inGame" === HN.d.get("gameState") && !(0, Fe.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = ON + Ct.e) : (this.pressGuardExtends = nN, this.pressGuardUntilMs = ON + (nN ? Ct.e : uN ? 500 : 250))
          }
        } else this.wasActive || this.resume(tN.root, ON);
        if (this.layerKind = tN.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), NN.wokeDevice && this.focusPointedStop(tN.root), this.validateFocus(tN, ON), ON < this.pressGuardUntilMs && this.pressGuardExtends && (NN.wasPressed((0, fN.h)("menuConfirm")) || NN.wasPressed((0, fN.h)("menuBack"))) && (this.pressGuardUntilMs = ON + Ct.e), ON >= this.pressGuardUntilMs && this.handleButtons(NN, tN)) return;
        const uN = "hybrid" === it();
        if (uN && (NN => {
            const nN = jt();
            return nN !== Jt && (Jt = nN, gt.lock()), gt.update(NN, (0, dN.i)().moveDeadzone)
          })(NN.leftStick)) return KN = this.getHandoff(), Yt = Tt(KN), Rt = jt(), void rN.e.handOffHeldInput();
        var KN;
        this.handleDirections(NN, tN, ON, !uN), this.handleScroll(NN, tN)
      }
      findOpenDropdown(NN) {
        const nN = NN.root.querySelector(Et);
        if (!nN || !(0, qN.q)(nN)) return null;
        let eN = this.dropdownLayers.get(nN);
        return eN || (this.dropdownLayerCounter++, eN = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: NN.layer.kind,
          getRoot: () => nN,
          close: () => {
            (0, xN.i)(nN)
          },
          memoryKey: null
        }, this.dropdownLayers.set(nN, eN)), {
          layer: eN,
          root: nN,
          order: NN.order
        }
      }
      focusPointedStop(NN) {
        const nN = (0, LN.e)(),
          eN = nN ? document.elementFromPoint(nN.x, nN.y) : null;
        if (!eN || !NN.contains(eN)) return;
        const tN = nO(eN, NN, this.getEnabledCandidates(NN));
        tN && this.setFocus(tN, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(NN, nN) {
        const eN = this.beginLayer(NN, nN),
          tN = Zt();
        return tN && eO(tN, NN.root) ? (this.takeOver(NN.root, tN, this.enteredLayerAtMs), eN) : (this.restoreLayerFocus(NN.root, eN), eN)
      }
      beginLayer(NN, nN) {
        return this.layerKey = nN, this.layerRoot = NN.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(nN)
      }
      restoreLayerFocus(NN, nN) {
        const eN = nN && this.layerKey ? this.findRemembered(NN, this.layerKey) : null;
        this.restoredFromMemory = null !== eN, this.setFocus(null !== eN && void 0 !== eN ? eN : this.pickInitial(NN, {
          waitForContent: !0
        }))
      }
      continueLayer(NN, nN) {
        this.layerKey = NN;
        const eN = this.memory.enter(NN);
        this.restoreOnFocusLoss = eN, this.movedInLayer && !eN && this.rememberFocus(nN)
      }
      resume(NN, nN) {
        var eN;
        const tN = Zt();
        tN && eO(tN, NN) ? this.takeOver(NN, tN, nN) : null !== (eN = this.focused) && void 0 !== eN && eN.isConnected && At(null, this.focused, (0, xN.w)(this.focused))
      }
      pickPreferred(NN) {
        var nN;
        return null !== (nN = this.layerKey ? this.findRemembered(NN, this.layerKey) : null) && void 0 !== nN ? nN : this.pickInitial(NN, {
          waitForContent: !0
        })
      }
      findRemembered(NN, nN) {
        return this.memory.has(nN) ? this.memory.recall(nN, this.getEnabledCandidates(NN)) : null
      }
      getHandoff() {
        var NN, nN, eN;
        const tN = null !== (NN = this.focused) && void 0 !== NN && NN.isConnected ? this.focused : null,
          ON = null !== (nN = this.layerRoot) && void 0 !== nN && nN.isConnected ? this.layerRoot : null;
        return {
          point: tN ? (0, xN.w)(tN) : null !== (eN = this.lastFocusedCentre) && void 0 !== eN ? eN : this.getLayerStartPoint(ON),
          element: tN,
          direction: null
        }
      }
      getLayerStartPoint(NN) {
        if (!NN) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const nN = this.pickInitial(NN, {
          includeDisabled: !0
        });
        return (0, xN.w)(null !== nN && void 0 !== nN ? nN : NN)
      }
      takeOver(NN, nN, eN) {
        const {
          element: tN,
          direction: ON,
          point: VN
        } = nN, uN = tN instanceof HTMLElement && (0, qN.u)(tN, NN) ? tN : null;
        if (!ON) {
          const nN = this.focused;
          return uN ? this.setFocus(uN, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(NN, VN), void(this.focused && this.focused === nN && this.focused.isConnected && At(null, this.focused, (0, xN.w)(this.focused)))
        }
        if (this.dpadRepeats.get(ON).update(!0, eN), uN) return this.setFocus(uN, {
          scroll: !1,
          byUser: !0
        }), void this.move(NN, ON, eN, !0);
        const KN = this.getEnabledCandidates(NN),
          HN = KN.map(NO),
          FN = Je(new DOMRect(VN.x, VN.y, 0, 0), HN, ON),
          fN = FN >= 0 ? FN : Ge(VN, HN);
        this.setFocus(fN >= 0 ? KN[fN] : this.pickInitial(NN), {
          byUser: !0
        })
      }
      focusNearest(NN, nN) {
        const eN = this.getEnabledCandidates(NN),
          tN = Ge(nN, eN.map(NO));
        this.setFocus(tN >= 0 ? eN[tN] : this.pickInitial(NN), {
          byUser: !0
        })
      }
      pickDefault(NN) {
        let {
          includeDisabled: nN = !1,
          exclude: eN = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tN = [...NN.querySelectorAll(Pt)].filter((tN => (null === eN || void 0 === eN || !eN.has(tN)) && (nN ? (0, qN.A)(tN, NN) : (0, qN.u)(tN, NN)))),
          ON = St(tN.map(vt));
        return ON >= 0 ? tN[ON] : null
      }
      pickNewAreaStart(NN, nN) {
        const eN = [...NN.querySelectorAll(zt)].filter(qN.q);
        for (const tN of [...(0, qN.i)(NN), ...eN]) {
          if (nN.has(tN)) continue;
          const NN = this.getEnabledCandidates(tN),
            eN = St(NN.map(vt));
          if (eN >= 0) return NN[eN]
        }
        return null
      }
      pickInitial(NN) {
        let {
          includeDisabled: nN = !1,
          waitForContent: eN = !1,
          enteredAtMs: tN = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ON = this.pickDefault(NN, {
          includeDisabled: nN
        });
        if (ON) return ON;
        const VN = NN => nN ? (0, qN.e)(NN) : this.getEnabledCandidates(NN);
        let uN = [];
        for (const dN of (0, qN.i)(NN))
          if (uN = VN(dN), uN.length > 0) break;
        if (0 === uN.length) {
          if (eN && performance.now() - tN < 1e4 && (0, qN.n)(NN)) return null;
          uN = VN(NN)
        }
        const KN = uN.map(NO),
          HN = MN(null),
          FN = uN.filter(((NN, nN) => DN(KN[nN], HN))),
          fN = FN.length > 0 ? FN : uN,
          rN = St(fN.map(vt));
        return rN >= 0 ? fN[rN] : null
      }
      validateFocus(NN, nN) {
        if (this.pendingFocus) {
          var eN, tN;
          const ON = this.pendingFocus.find();
          if (ON && (0, qN.u)(ON, NN.root)) return this.pendingFocus = null, void this.setFocus(ON, {
            byUser: !0
          });
          nN > this.pendingFocus.untilMs && (null === (eN = (tN = this.pendingFocus).holdWhile) || void 0 === eN || !eN.call(tN)) && (this.pendingFocus = null)
        }
        const ON = this.focused,
          VN = !!ON && (0, qN.u)(ON, NN.root);
        if (!(!VN && ON && ON === this.lastActivated && nN - this.lastActivatedAtMs < 5e3 && NN.root.contains(ON) && (0, qN.q)(ON) && (0, qN.x)(ON))) {
          if (!VN && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = nN, void this.restoreLayerFocus(NN.root, !0);
          if ((!VN || !this.movedInLayer && !this.scrolledInLayer) && !(nN - this.lastRefocusCheckMs < (VN ? 200 : 50)))
            if (this.lastRefocusCheckMs = nN, VN) {
              const eN = nN - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(NN.root) : null,
                tN = null !== eN && void 0 !== eN ? eN : this.restoredFromMemory ? null : this.pickDefault(NN.root);
              tN && tN !== ON && this.setFocus(tN)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const nN = this.pendingFocus;
                return this.focusNearest(NN.root, this.lastFocusedCentre), void(this.pendingFocus = nN)
              }
              this.setFocus(this.pickPreferred(NN.root))
            }
        }
      }
      handleButtons(NN, nN) {
        if (NN.wasPressed((0, fN.h)("menuToggleCursor"))) return wt(this.getHandoff()), !0;
        if (NN.wasPressed((0, fN.h)("menuBack"))) {
          const NN = (0, xN.i)(nN.root);
          return NN ? this.setFocus(NN, {
            byUser: !0
          }) : Pe(this, nN.root) || ((0, xN.e)(nN.root) ? this.returnToOpener(nN.root) : this.backToStrip(nN.root) || Bt()), !0
        }
        const eN = (0, fN.h)("menuConfirm");
        var tN, ON;
        NN.wasPressed(eN) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (tN = null === (ON = this.focused) || void 0 === ON ? void 0 : ON.getAttribute("data-pad-repeat")) && void 0 !== tN ? tN : null, this.confirmRepeated = NN.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (NN.wasReleased(eN)) {
          const NN = this.confirmPressedOn;
          if (this.confirmPressedOn = null, NN && !this.confirmRepeated && NN === this.focused && NN.isConnected && !(0, qN.x)(NN)) {
            const eN = NN.matches("[data-pad-tab]") ? NN.closest(Wt) : null;
            eN ? this.enterTab(NN, eN, nN.root, performance.now()) : this.activate(NN)
          }
          return !0
        }
        return this.repeatConfirm(NN, eN), et(this, NN, nN)
      }
      repeatConfirm(NN, nN) {
        const eN = this.confirmPressedOn;
        eN && null !== this.confirmRepeatKey && NN.isHeld(nN) && (eN === this.focused && eN.isConnected && !(0, qN.x)(eN) && eN.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? eN.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(eN)) : this.confirmRepeatKey = null)
      }
      backToStrip(NN) {
        const nN = this.focused;
        if (!(0, dN.i)().menuBackToCategories) return !1;
        const eN = null !== nN && void 0 !== nN && nN.isConnected ? this.tabStripNav.backToStrip(nN, this.getEnabledCandidates(NN), NN) : null;
        return eN && this.setFocus(eN, {
          byUser: !0
        }), null !== eN
      }
      returnToOpener(NN) {
        const nN = this.lastActivatedKey;
        nN && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var eN;
          return null !== (eN = this.getEnabledCandidates(NN).find((NN => (0, xN.y)(NN) === nN))) && void 0 !== eN ? eN : null
        })))
      }
      activate(NN) {
        var nN;
        if ((0, Mt.e)(NN) || (0, xN.A)(NN)) return;
        this.lastActivatedKey = null !== (nN = (0, xN.y)(NN)) && void 0 !== nN ? nN : this.lastActivatedKey, this.lastActivated = NN, this.lastActivatedAtMs = performance.now(), this.rememberFocus(NN);
        const eN = this.layerRoot;
        if (eN) {
          const nN = new Set(eN.querySelectorAll(Pt)),
            tN = new Set(eN.querySelectorAll(`[data-pad-initial-area], ${zt}`)),
            ON = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var ON;
            return (0, qN.u)(NN, eN) ? null : null !== (ON = this.pickDefault(eN, {
              exclude: nN
            })) && void 0 !== ON ? ON : this.pickNewAreaStart(eN, tN)
          }), 5e3, (() => NN.isConnected && (0, qN.x)(NN) && performance.now() - ON < 6e4))
        }(0, xN.c)(NN), (0, xN.f)(NN)
      }
      handleDirections(NN, nN, eN, tN) {
        const ON = Me(nN.layer.kind) ? (0, fN.h)("chat") : null;
        for (const KN of BN.B) {
          this.dpadRepeats.get(KN).update(NN.isHeld(KN), eN) && (KN !== ON || NN.wasPressed(KN)) && this.move(nN.root, KN, eN, !0)
        }
        const VN = tN ? (0, BN.j)(NN.leftStick, (0, dN.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          uN = this.stickRepeat.update((0, BN.bb)(VN), eN);
        if (uN && this.move(nN.root, uN, eN, !0), this.retryMove && eN >= this.retryMove.atMs) {
          const {
            direction: NN
          } = this.retryMove;
          this.retryMove = null, this.move(nN.root, NN, eN, !1)
        }
      }
      move(NN, nN, eN, tN) {
        var ON;
        let VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (ON = this.tabOpenWait) || void 0 === ON ? void 0 : ON.wait) && nN === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const uN = this.focused;
        if (!uN || !uN.isConnected) {
          const nN = this.pickInitial(NN);
          return void(nN && this.setFocus(nN, {
            byUser: !0
          }))
        }
        const KN = "Left" === nN || "Right" === nN,
          HN = KN ? (0, Mt.e)(uN) : null;
        if (HN) return void HN.adjust("Left" === nN ? -1 : 1);
        const FN = NN => null !== NN.closest("[data-pad-friends-column]"),
          fN = FN(uN),
          rN = NO(uN),
          dN = KN || uN.closest(Wt) ? null : (NN => {
            const nN = new Map;
            return eN => {
              const tN = eN.closest(Wt);
              if (!tN) return !1;
              let ON = nN.get(tN);
              if (void 0 === ON) {
                const eN = NO(tN);
                ON = ge(NN, eN) && (eN.right <= NN.left || eN.left >= NN.right), nN.set(tN, ON)
              }
              return ON
            }
          })(rN),
          LN = null !== uN.closest(mt),
          BN = this.getEnabledCandidates(NN).filter((NN => NN !== uN && (KN || FN(NN) === fN) && !(null !== dN && void 0 !== dN && dN(NN)) && (LN || !NN.closest(mt)))),
          jN = BN.map(NO),
          TN = GN(uN, "y", NN),
          hN = MN(TN);
        if (!VN && !DN(rN, hN)) {
          const NN = BN.filter(((NN, nN) => DN(jN[nN], hN)));
          if (NN.length > 0) {
            const nN = {
              x: hN.left + hN.width / 2,
              y: hN.top + hN.height / 2
            };
            return void this.setFocus(NN[Ge(nN, NN.map(NO))], {
              byUser: !0
            })
          }
        }
        const RN = KN ? ((NN, nN, eN) => {
            const tN = NO(NN),
              ON = NN.closest(Wt),
              VN = ON ? NO(ON) : null;
            return nN.map(((nN, uN) => {
              const KN = eN[uN];
              if (KN.bottom > tN.top && KN.top < tN.bottom) return !0;
              const HN = nN.closest(Wt);
              if (ON && VN) return HN !== ON && (null !== HN || KN.bottom <= VN.top || KN.top >= VN.bottom);
              if (HN) return !ge(tN, NO(HN));
              let FN = NN;
              for (let eN = NN.parentElement; eN && !eN.contains(nN); eN = eN.parentElement) FN = eN;
              const fN = NO(FN);
              return KN.right > fN.left && KN.left < fN.right
            }))
          })(uN, BN, jN) : void 0,
          XN = KN && !uN.closest(Wt) ? (NN => NN.map((NN => !NN.closest(pt))))(BN) : void 0,
          YN = ((NN, nN) => {
            const eN = [];
            for (let ON = NN; ON; ON = ON.parentElement) eN.push(ON);
            const tN = new Map;
            return eN.forEach(((NN, nN) => {
              tN.set(NN, eN.length - 1 - nN)
            })), nN.map((NN => {
              for (let nN = NN; nN; nN = nN.parentElement) {
                const NN = tN.get(nN);
                if (void 0 !== NN) return NN
              }
              return -1
            }))
          })(uN, BN),
          gN = KN ? "x" : "y",
          JN = GN(uN, gN, NN);
        let iN = Je(rN, jN, nN, YN, RN, XN);
        if (iN >= 0 && JN && !JN.contains(BN[iN])) {
          const NN = BN.flatMap(((NN, nN) => JN.contains(NN) ? [nN] : [])),
            eN = nN => nN && NN.map((NN => nN[NN])),
            tN = Je(rN, NN.map((NN => jN[NN])), nN, NN.map((NN => YN[NN])), eN(RN), eN(XN));
          iN = tN >= 0 ? NN[tN] : iN
        }
        if (iN >= 0) return void this.moveTo(uN, BN[iN], BN, NN, nN, VN);
        if (!tN) return;
        const wN = "Right" === nN || "Down" === nN ? 1 : -1;
        if (JN && yN(JN, gN, wN)) {
          const NN = "y" === gN ? JN.clientHeight : JN.clientWidth;
          CN(JN, gN, wN * NN * .5), this.retryMove = {
            direction: nN,
            atMs: eN + 80
          }
        }
      }
      moveTo(NN, nN, eN, tN, ON, VN) {
        const uN = this.tabStripNav.findTabContent(NN, nN, eN);
        uN && "true" !== NN.dataset.padSelected ? this.openTab(NN, uN, tN, ON) : VN && !uN || this.setFocus(this.tabStripNav.redirect(NN, nN, eN, tN), {
          byUser: !0
        })
      }
      openTab(NN, nN, eN, tN) {
        const ON = nN.parentElement;
        (0, xN.c)(NN), this.focusWhenFound((() => "true" !== NN.dataset.padSelected ? null : nN.isConnected ? this.tabStripNav.pickContentStart(nN, this.getEnabledCandidates(eN), eN) : ON ? this.tabStripNav.pickReplacedContentStart(NN, ON, this.getEnabledCandidates(eN), eN) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: tN
        }
      }
      enterTab(NN, nN, eN, tN) {
        this.move(eN, (NN => {
          const nN = [...NN.querySelectorAll(Ut)].filter((nN => nN.closest(kt) === NN));
          if (nN.length >= 2) {
            const NN = nN[0].getBoundingClientRect(),
              eN = nN[1].getBoundingClientRect();
            return Math.abs(eN.top - NN.top) > Math.abs(eN.left - NN.left) ? "Right" : "Down"
          }
          const eN = NN.getBoundingClientRect();
          return eN.height > eN.width ? "Right" : "Down"
        })(nN), tN, !1, !0), this.focused !== NN || this.pendingFocus || this.activate(NN)
      }
      handleScroll(NN, nN) {
        const eN = (0, BN.j)(NN.rightStick, .2);
        if (0 === eN.x && 0 === eN.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const tN = NN.dtMs / 1e3;
        for (const VN of ["x", "y"]) {
          var ON;
          const NN = eN[VN];
          if (0 === NN) continue;
          const uN = null !== (ON = GN(this.focused, VN, nN.root)) && void 0 !== ON ? ON : cN(nN.root, VN);
          if (!uN) continue;
          const KN = Math.sign(NN) * NN * NN * 1500 * tN + this.scrollRemainder[VN],
            HN = Math.trunc(KN);
          this.scrollRemainder[VN] = KN - HN, 0 !== HN && (CN(uN, VN, HN), this.scrolledInLayer = !0)
        }
      }
    };
    var OO = eN(10993);
    var VO = eN(11511),
      uO = eN(11519);
    const KO = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      HO = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...KO,
          minIntervalMs: 1e3
        },
        preview: {
          ...KO,
          minIntervalMs: 0
        }
      };
    const FO = new class {
        constructor(NN) {
          this.deps = NN, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = NN => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", NN))
          }
        }
        play(NN, nN) {
          const eN = HO[NN];
          if (!this.deps.isVibrationOn() || eN.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const tN = this.lastPlayedMs[NN];
          if (void 0 !== tN && nN - tN < eN.minIntervalMs) return !1;
          const ON = this.deps.getActuator();
          if (!ON) return !1;
          this.lastPlayedMs[NN] = nN;
          const {
            duration: VN,
            strongMagnitude: uN,
            weakMagnitude: KN
          } = eN;
          try {
            ON.playEffect("dual-rumble", {
              duration: VN,
              strongMagnitude: uN,
              weakMagnitude: KN
            }).catch(this.logFailure)
          } catch (HN) {
            this.logFailure(HN)
          }
          return !0
        }
      }({
        getActuator: () => (NN => {
          const nN = null === NN || void 0 === NN ? void 0 : NN.vibrationActuator;
          return "function" === typeof(null === nN || void 0 === nN ? void 0 : nN.playEffect) ? nN : null
        })(uN.f.getActiveGamepad()),
        isVibrationOn: () => (0, dN.i)().vibration,
        isPadInUse: LN.m
      }),
      fO = NN => {
        FO.play(NN, performance.now())
      };
    var rO = eN(11002),
      dO = eN(5428),
      LO = eN(787),
      BO = eN(40),
      jO = eN(1079);
    class TO {
      constructor(NN) {
        this.deps = NN
      }
      check() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const nN = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!nN) return "skipped";
        const eN = NN ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === eN || this.deps.readReportedVisitId() === eN ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(eN), this.deps.Yr(nN, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const hO = "controllerUsageReportedVisit";
    var RO = eN(1666),
      XO = eN(2152),
      YO = eN(1060),
      gO = eN(1791),
      JO = eN(1485);
    const iO = NN => ({
        translationKey: `controller:${NN}`
      }),
      wO = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: iO("padButtonView"),
        Menu: iO("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: iO("padButtonDpadUp"),
        Down: iO("padButtonDpadDown"),
        Left: iO("padButtonDpadLeft"),
        Right: iO("padButtonDpadRight"),
        Home: iO("padButtonHome"),
        LeftStick: iO("padButtonLeftStick"),
        RightStick: iO("padButtonRightStick")
      },
      ZO = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: iO("padButtonCreate"),
          Menu: iO("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      bO = (NN, nN) => {
        var eN;
        const tN = null !== (eN = ZO[NN][nN]) && void 0 !== eN ? eN : wO[nN];
        return "string" === typeof tN ? tN : (0, ON.x)(JO.f.get().getCurrentLanguageCode(), tN.translationKey)
      },
      GO = NN => {
        let {
          glyph: nN,
          family: eN,
          className: tN
        } = NN;
        const ON = (0, LN.G)(),
          VN = null !== eN && void 0 !== eN ? eN : ON,
          uN = (0, rO.g)(VN, nN);
        return (0, SN.jsx)("span", {
          className: IN()("ControllerGlyph", tN),
          role: "img",
          "aria-label": bO(VN, nN),
          style: {
            "--pad-glyph-mask": `url(${uN})`,
            "--pad-glyph-aspect": (0, rO.c)(VN, nN)
          }
        })
      };
    var sO = eN(2386);
    const cO = NN => {
      let {
        action: nN
      } = NN;
      const {
        t: eN
      } = (0, ON.D)();
      switch (nN.kind) {
        case "reload":
          return (0, SN.jsx)("span", {
            children: eN("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, SN.jsx)(sO.b, {
            text: nN.description ? [{
              icon: nN.icon
            }, ` ${nN.description}`] : [{
              icon: nN.icon
            }]
          });
        case "touchButton":
          return (0, SN.jsx)(sO.b, {
            text: nN.label
          })
      }
    };
    var oO = eN(11528);
    const yO = NN => {
      let {
        hold: nN
      } = NN;
      return (0, SN.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${nN.holdMs}ms`
        },
        children: (0, SN.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, nN.id)
    };
    var CO = eN(11558),
      MO = eN(11560),
      DO = eN(11563),
      pO = eN(11553);
    const vO = () => {
        const {
          gameState: NN
        } = (0, HN.s)(["gameState"]), nN = (0, LN.C)(), [tN, ON] = (0, pN.useState)(!1), [VN, uN] = (0, pN.useState)(!1);
        return (0, pN.useEffect)((() => {
          "inGame" === NN && ON(!0)
        }), [NN]), (0, pN.useEffect)((() => {
          if (!tN) return;
          let NN = null,
            nN = !1;
          return (YO.F ? Promise.all([eN.e(94), eN.e(120), eN.e(346), eN.e(347), eN.e(298), eN.e(282), eN.e(119), eN.e(145)]).then((() => eN(45291))).then((NN => NN.startWasmPadGameplay)) : Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(225), eN.e(301), eN.e(319), eN.e(101), eN.e(120), eN.e(289), eN.e(292), eN.e(125), eN.e(229), eN.e(148), eN.e(146), eN.e(100), eN.e(116), eN.e(194), eN.e(195), eN.e(298), eN.e(228)]).then((() => eN(45406))).then((NN => NN.startPadGameplay))).then((eN => {
            nN || (NN = eN())
          })).catch((NN => {
            console.error("Pad gameplay failed to load", NN), nN || uN(!0)
          })), () => {
            var eN;
            nN = !0, null === (eN = NN) || void 0 === eN || eN()
          }
        }), [tN]), (0, pN.useEffect)((() => {
          VN && nN && (uN(!1), RO.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((NN => {
            !0 === NN && (0, XO.reloadBloxd)()
          })))
        }), [VN, nN]), (0, SN.jsxs)(SN.Fragment, {
          children: [(0, SN.jsx)(IO, {}), (0, SN.jsx)(SO, {}), (0, SN.jsx)(kO, {})]
        })
      },
      IO = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, LN.C)(), {
          gameState: eN,
          isUiHidden: tN
        } = (0, HN.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: VN
        } = (0, dN.o)(), uN = (0, oO.g)(), KN = (0, oO.k)(), [FN, rN] = (0, pN.useState)(DO.c);
        return (0, gO.e)(pO.s, rN), !nN || VN || tN || "inGame" !== eN || !uN && !FN ? null : (0, SN.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [uN && (0, SN.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, SN.jsx)(GO, {
              glyph: (0, fN.h)("actionButton")
            }), (0, SN.jsx)(cO, {
              action: uN
            }), KN && (0, SN.jsx)("span", {
              className: "PadActionHintMore",
              children: NN("controller:gameplayActionWheelHint")
            })]
          }), FN && (0, SN.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, SN.jsx)(GO, {
              glyph: (0, fN.h)("pickBlock")
            }), (0, SN.jsx)("span", {
              children: NN("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      SO = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, LN.C)(), {
          gameState: eN,
          isUiHidden: tN
        } = (0, HN.s)(["gameState", "isUiHidden"]), [VN, uN] = (0, pN.useState)(CO.c);
        return (0, gO.e)(pO.r, uN), nN && !tN && "inGame" === eN && VN ? (0, SN.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, SN.jsx)("span", {
            children: NN("controller:gameplayDropStack")
          }), (0, SN.jsx)(yO, {
            hold: VN
          })]
        }) : null
      },
      kO = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, LN.C)(), {
          gameState: eN,
          isUiHidden: tN
        } = (0, HN.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: VN
        } = (0, dN.o)(), [uN, KN] = (0, pN.useState)(MO.e);
        return (0, gO.e)(pO.p, KN), nN && !tN && "inGame" === eN && uN ? (0, SN.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!VN && (0, SN.jsx)(GO, {
            glyph: (0, fN.h)("attack")
          }), (0, SN.jsx)("span", {
            children: NN("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var UO = eN(11572),
      QO = eN(2468),
      lO = eN(4004),
      xO = eN(10978);
    const aO = NN => NN && !(0, UO.e)(QO.e.get("shopInfo")),
      PO = () => {
        const NN = "inGame" === (0, HN.s)(["gameState"]).gameState;
        return (0, lO.i)("shopInfo", (() => {
          (0, xO.h)(aO(NN))
        })), (0, pN.useEffect)((() => {
          (0, xO.h)(aO(NN))
        }), [NN]), null
      },
      EO = () => {
        const {
          t: NN
        } = (0, ON.D)(), {
          hideButtonHints: nN
        } = (0, dN.o)();
        (0, LN.G)();
        const eN = (0, kn.j)();
        return (0, pN.useEffect)((() => (() => {
          const NN = rN.e.register({
              name: "inventory",
              isActive: Ke.isActive,
              onFrame: Ke.onFrame,
              onDeactivate: Ke.onDeactivate,
              wakePressActs: Ke.wakePressActs
            }),
            nN = NN => {
              Ke.noteRealPointer(NN), Ke.shouldBlockRealPointer(NN) && NN.stopPropagation()
            };
          for (const uN of He) window.addEventListener(uN, nN, !0);
          const eN = (0, zN.l)((() => {
              "inventory" !== rN.e.getActiveConsumerName() && Ke.forgetSurface()
            })),
            tN = NN => {
              const nN = NN.target;
              (0, LN.m)() && (0, EN.j)(nN) && nN.closest(gn) && (0, zN.j)() && (0, zN.r)(nN)
            };
          document.addEventListener("focusout", tN, !0);
          const {
            invalidate: ON,
            onScroll: VN
          } = Ke.targets;
          return document.addEventListener("scroll", VN, !0), window.addEventListener("resize", ON), () => {
            NN(), eN();
            for (const NN of He) window.removeEventListener(NN, nN, !0);
            document.removeEventListener("scroll", VN, !0), document.removeEventListener("focusout", tN, !0), window.removeEventListener("resize", ON), Ke.targets.disconnect()
          }
        })()), []), (0, SN.jsxs)(SN.Fragment, {
          children: [(0, SN.jsx)(lN, {
            placer: Ke.ring,
            className: "InventorySlotCursorRing"
          }), eN.showing && !nN && (0, SN.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: WN(eN).map((nN => {
              let {
                actions: tN,
                labelKey: ON
              } = nN;
              return (0, SN.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [tN.map((NN => (0, SN.jsx)(GO, {
                  glyph: (0, fN.h)(NN)
                }, NN))), (0, SN.jsx)("span", {
                  children: NN(`controller:${ON}`)
                }), "inventoryDrop" === ON && eN.dropStackHold && (0, SN.jsx)(yO, {
                  hold: eN.dropStackHold
                })]
              }, ON)
            }))
          })]
        })
      },
      mO = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      WO = NN => Array.from(NN).map((NN => ({
        type: "char",
        char: NN,
        width: 1
      }))),
      zO = function(NN) {
        return {
          type: "command",
          command: NN,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      qO = [zO("page", 2), zO("otherPage"), zO("caretLeft"), zO("space", 3), zO("caretRight"), zO("close", 1.5), zO("submit", 1.5)],
      AO = [zO("page", 2), zO("otherPage"), zO("caretLeft"), zO("space", 2), zO("caretRight"), zO("newline"), zO("close", 1.5), zO("submit", 1.5)],
      NV = [
        [...WO("1234567890"), zO("backspace")], WO("qwertyuiop/"), WO("asdfghjkl'?"), [zO("shift", 2), ...WO("zxcvbnm,.")]
      ],
      nV = [
        [...WO("1234567890"), zO("backspace")], WO("!@#$%^&*()/"), WO('-_=+[]{};:"'), WO("~`|\\<>'\u20ac\xa3,.")
      ],
      eV = {
        letters: NV,
        accents: [
          [...WO("1234567890"), zO("backspace")], WO("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), WO("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [zO("shift", 2), ...WO("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: nV
      },
      tV = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      OV = (NN, nN) => "letters" === NN ? nN ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === NN ? "symbols" : "accents"
      },
      VV = function(NN, nN) {
        const eN = ((NN, nN) => [...eV[NN], nN ? AO : qO])(NN, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === nN) return eN;
        const tN = Math.min(2, uV(eN[0]) / nN);
        return [Array.from({
          length: nN
        }, ((NN, nN) => ({
          type: "phrase",
          phraseIndex: nN,
          width: tN
        }))), ...eN]
      },
      uV = NN => NN.reduce(((NN, nN) => NN + nN.width), 0),
      KV = NN => Math.max(...NN.map(uV)),
      HV = (NN, nN) => {
        const eN = NN[nN.row];
        let tN = (KV(NN) - uV(eN)) / 2;
        for (let ON = 0; ON < nN.col; ON++) tN += eN[ON].width;
        return tN + eN[nN.col].width / 2
      },
      FV = (NN, nN, eN) => {
        let tN = 0,
          ON = 1 / 0;
        for (let VN = 0; VN < NN[nN].length; VN++) {
          const uN = Math.abs(HV(NN, {
            row: nN,
            col: VN
          }) - eN);
          uN < ON - 1e-9 && (tN = VN, ON = uN)
        }
        return tN
      },
      fV = (NN, nN) => {
        const eN = Math.max(0, Math.min(NN.length - 1, nN.row));
        return {
          row: eN,
          col: Math.max(0, Math.min(NN[eN].length - 1, nN.col))
        }
      },
      rV = (NN, nN, eN) => "once" === NN && nN - eN <= 400 ? "caps" : "off" === NN ? "once" : "off",
      dV = (NN, nN) => "once" === NN && (NN => NN.toLowerCase() !== NN.toUpperCase())(nN) ? "off" : NN,
      LV = (NN, nN, eN) => {
        if ("symbols" === nN || "off" === eN) return NN;
        const tN = NN.toUpperCase();
        return 1 === tN.length ? tN : NN
      };
    var BV = eN(11432),
      jV = eN(11580);
    const TV = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      hV = ["cu", "nameTag"],
      RV = NN => {
        const nN = NN.target instanceof HTMLTextAreaElement && !hV.includes(NN.kind);
        return VV(NN.page, "chat" === NN.kind ? jV.f.length : 0, nN)
      },
      XV = NN => {
        const nN = NN.getBoundingClientRect(),
          eN = window.innerHeight,
          tN = nN.top + nN.height / 2 < eN / 2 ? "bottom" : "top",
          ON = "bottom" === tN ? eN - nN.bottom - 6 : nN.top - 6;
        return {
          placement: tN,
          maxHeightPx: Math.min(.46 * eN, Math.max(.3 * eN, ON))
        }
      },
      YV = NN => {
        (0, oe.g)(NN) ? (0, oe.b)().close(): (tO.noteChosenStop(NN), NN.blur())
      };
    class gV {
      constructor(NN) {
        this.host = NN, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(NN, nN) {
        this.phraseTexts = NN, this.phrasesFill = nN
      }
      pressKey(NN) {
        const nN = this.host.getState(),
          eN = RV(nN),
          tN = eN[NN.row][NN.col];
        this.host.setState({
          ...nN,
          focus: NN,
          preferredX: HV(eN, NN)
        }), "char" === tN.type ? this.typeChar(tN.char) : "command" === tN.type ? this.runCommand(tN.command) : this.sendPhrase(tN.phraseIndex)
      }
      runCommand(NN) {
        const nN = this.host.getState();
        switch (NN) {
          case "backspace":
            (0, EN.e)(nN.target);
            break;
          case "space":
            (0, EN.i)(nN.target, " ");
            break;
          case "newline":
            (0, EN.i)(nN.target, "\n");
            break;
          case "caretLeft":
            (0, EN.k)(nN.target, -1);
            break;
          case "caretRight":
            (0, EN.k)(nN.target, 1);
            break;
          case "shift": {
            const NN = performance.now();
            this.host.setState({
              ...nN,
              shift: rV(nN.shift, NN, this.lastShiftPressMs)
            }), this.lastShiftPressMs = NN;
            break
          }
          case "page":
          case "otherPage": {
            const eN = OV(nN.page, nN.accentsFirst)[NN];
            this.host.setState({
              ...nN,
              page: eN,
              focus: fV(RV({
                ...nN,
                page: eN
              }), nN.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, oe.g)(nN.target) && (0, oe.b)().selectNextChannel()
        }
      }
      submit() {
        var NN, nN;
        const {
          target: eN
        } = this.host.getState();
        this.host.hide(), (0, oe.g)(eN) ? (0, oe.b)().submit() : (tO.noteChosenStop(eN), null === (NN = (nN = (0, oe.f)(eN)).submit) || void 0 === NN || NN.call(nN), document.activeElement === eN && eN.blur())
      }
      close() {
        const {
          target: NN
        } = this.host.getState();
        this.host.hide(), YV(NN)
      }
      typeChar(NN) {
        const {
          target: nN,
          page: eN,
          shift: tN
        } = this.host.getState();
        (0, EN.i)(nN, LV(NN, eN, tN)), this.host.setState({
          ...this.host.getState(),
          shift: dV(tN, NN)
        })
      }
      sendPhrase(NN) {
        if (this.phrasesFill) {
          const {
            target: nN
          } = this.host.getState(), eN = this.phraseTexts[NN];
          eN && (nN.setSelectionRange(0, nN.value.length), (0, EN.i)(nN, eN))
        } else jV.j.claim(performance.now()) && (this.host.hide(), (0, oe.b)().sendLine(this.phraseTexts[NN]))
      }
    }
    var JV = eN(11458);
    const iV = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      wV = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class ZV {
      constructor(NN, nN) {
        this.host = NN, this.editor = nN, this.lastDirection = null, this.navRepeat = new BN.d((0, jN.b)(iV)), this.commandRepeats = new Map(mO.filter((NN => {
          let {
            repeats: nN
          } = NN;
          return nN
        })).map((NN => {
          let {
            command: nN
          } = NN;
          return [nN, (0, jN.b)(wV)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const NN of this.commandRepeats.values()) NN.reset()
      }
      onVisibleFrame(NN) {
        const nN = performance.now();
        for (const {
            command: ON,
            action: VN
          }
          of mO) {
          const eN = (0, fN.h)(VN),
            tN = this.commandRepeats.get(ON);
          if ((tN ? tN.update(NN.isHeld(eN), nN) : NN.wasPressed(eN)) && (this.editor.runCommand(ON), !this.host.getState().visible)) return
        }
        if (NN.wasPressed((0, fN.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const eN = this.readNavDirection(NN);
        this.lastDirection = eN;
        const tN = this.navRepeat.update(eN, nN);
        tN && this.navigate(tN)
      }
      onHiddenFrame(NN, nN) {
        var eN;
        if (NN.wasPressed((0, fN.h)("keyboardClose"))) return void YV(nN);
        const tN = (0, fN.h)("keyboardType");
        if (NN.wasPressed(tN)) return rN.e.consumeButton(tN), void this.host.open(nN);
        const ON = this.readNavDirection(NN),
          VN = null !== ON && ON !== this.lastDirection;
        if (this.lastDirection = ON, !VN || (0, oe.g)(nN)) return;
        const uN = (null === (eN = Lt()) || void 0 === eN ? void 0 : eN.root.contains(nN)) || null !== nN.closest(".EntireInventoryWrapper");
        YV(nN), uN && rN.e.handOffHeldInput()
      }
      navigate(NN) {
        const nN = this.host.getState();
        if ("Up" === NN && 0 === nN.focus.row && "chat" === nN.kind) return (0, oe.b)().stepHistory(), void this.host.setState({
          ...nN
        });
        const eN = ((NN, nN, eN, tN) => {
          if ("Left" === eN || "Right" === eN) {
            const tN = NN[nN.row].length,
              ON = (nN.col + ("Right" === eN ? 1 : -1) + tN) % tN,
              VN = {
                row: nN.row,
                col: ON
              };
            return {
              pos: VN,
              preferredX: HV(NN, VN)
            }
          }
          const ON = (nN.row + ("Down" === eN ? 1 : -1) + NN.length) % NN.length;
          return {
            pos: {
              row: ON,
              col: FV(NN, ON, tN)
            },
            preferredX: tN
          }
        })(RV(nN), nN.focus, NN, nN.preferredX);
        this.host.setState({
          ...nN,
          focus: eN.pos,
          preferredX: eN.preferredX
        })
      }
      readNavDirection(NN) {
        for (const nN of BN.B)
          if (NN.isHeld(nN)) return nN;
        return (0, BN.bb)((0, BN.j)(NN.leftStick, (0, dN.i)().moveDeadzone))
      }
    }
    const bV = ["Up", "Down", "Left", "Right"],
      GV = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const sV = new class {
      constructor() {
        this.state = TV, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new gV(this), this.padInput = new ZV(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(NN) {
        const nN = NN.visible !== this.state.visible;
        this.state = NN;
        for (const eN of this.listeners) eN();
        nN && FN.k.dr(JV.d, NN.visible)
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      install() {
        const NN = rN.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, EN.j)(document.activeElement),
            onFrame: NN => {
              this.onFrame(NN)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: NN => bV.includes(NN) || !this.state.visible && NN === (0, fN.h)("keyboardType")
          }),
          nN = NN => {
            const nN = NN.target;
            (0, EN.j)(nN) && (nN === this.pendingChatInput || (0, LN.m)() ? this.open(nN) : this.state.visible && nN !== this.state.target && (this.ownedField = null, this.hide()))
          },
          eN = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          tN = NN => {
            NN.isTrusted && this.state.visible && (NN => !NN.repeat && !GV.has(NN.key) && !(0, BV.c)(NN.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(NN.key))(NN) && this.hide()
          },
          ON = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...XV(this.state.target)
            })
          };
        document.addEventListener("focusin", nN, !0), document.addEventListener("focusout", eN, !0), window.addEventListener("keydown", tN, !0), window.addEventListener("resize", ON);
        const VN = FN.k.subscribe(pO.d, (() => {
            this.openChat()
          })),
          uN = FN.k.subscribe(JV.f, (NN => {
            this.openForField(NN)
          }));
        return () => {
          NN(), document.removeEventListener("focusin", nN, !0), document.removeEventListener("focusout", eN, !0), window.removeEventListener("keydown", tN, !0), window.removeEventListener("resize", ON), FN.k.unsubscribe(VN), FN.k.unsubscribe(uN), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const NN = (0, oe.b)();
        NN ? document.activeElement !== NN.input ? (this.clearPendingChat(), this.pendingChatInput = NN.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), NN.open()) : this.open(NN.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(NN) {
        (0, EN.j)(NN) ? (document.activeElement !== NN && NN.focus(), document.activeElement === NN && this.open(NN)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", NN)
      }
      open(NN) {
        var nN;
        if (this.clearPendingChat(), this.ownedField = NN, this.state.visible && this.state.target === NN) return;
        this.restoreInputMode(), (0, EN.m)(NN), this.savedInputMode = NN.getAttribute("inputmode"), NN.setAttribute("inputmode", "none");
        const eN = {
          ...TV,
          visible: !0,
          target: NN,
          kind: (0, oe.g)(NN) ? "chat" : null !== (nN = (0, oe.f)(NN).kind) && void 0 !== nN ? nN : null,
          accentsFirst: (tN = JO.f.get().getCurrentLanguageCode(), tV.has(tN)),
          ...XV(NN)
        };
        var tN;
        const ON = RV(eN),
          VN = ((NN, nN) => {
            for (let eN = 0; eN < NN.length; eN++) {
              const tN = NN[eN].findIndex((NN => "char" === NN.type && NN.char === nN));
              if (-1 !== tN) return {
                row: eN,
                col: tN
              }
            }
            return null
          })(ON, "q");
        this.padInput.reset(), this.setState({
          ...eN,
          focus: VN,
          preferredX: HV(ON, VN)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(TV))
      }
      onFrame(NN) {
        if (this.releaseLostField()) return;
        const nN = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(NN) : (0, EN.j)(nN) && this.padInput.onHiddenFrame(NN, nN)
      }
      releaseLostField() {
        const NN = this.ownedField;
        return !(null === NN || NN.isConnected && document.activeElement === NN) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: NN
        } = this.state;
        NN && (null === this.savedInputMode ? NN.removeAttribute("inputmode") : NN.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var cV = eN(11588),
      oV = eN(5152);
    const yV = new Map(mO.map((NN => {
        let {
          command: nN,
          action: eN
        } = NN;
        return [nN, eN]
      }))),
      CV = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      MV = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        cu: "controller:keyboardTargetBookTitle"
      },
      DV = NN => {
        const nN = (() => {
          const [, NN] = (0, pN.useReducer)((NN => NN + 1), 0);
          return NN
        })();
        (0, pN.useEffect)((() => {
          if (!NN) return;
          const eN = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const ON of eN) NN.addEventListener(ON, nN);
          document.addEventListener("selectionchange", nN);
          const tN = new MutationObserver(nN);
          return tN.observe(NN, {
            attributeFilter: ["placeholder"]
          }), () => {
            tN.disconnect();
            for (const tN of eN) NN.removeEventListener(tN, nN);
            document.removeEventListener("selectionchange", nN)
          }
        }), [NN, nN])
      },
      pV = NN => {
        NN.preventDefault()
      },
      vV = NN => {
        "mouse" !== NN.pointerType && NN.preventDefault()
      },
      IV = () => {
        var NN;
        const {
          t: nN
        } = (0, ON.D)(), eN = (() => {
          const [NN, nN] = (0, pN.useState)(sV.getState());
          return (0, pN.useEffect)((() => sV.subscribe((() => {
            nN(sV.getState())
          }))), []), NN
        })(), tN = (0, LN.C)(), VN = (0, pN.useRef)(null);
        (0, dN.o)(), (0, LN.G)(), (0, pN.useEffect)((() => {
          const NN = sV.install(),
            nN = null;
          return () => {
            NN(), null === nN || void 0 === nN || nN()
          }
        }), []);
        const uN = (0, cV.t)(),
          KN = eN.visible && "chat" === eN.kind ? eN.target : null;
        DV(KN);
        const HN = null !== (NN = null === KN || void 0 === KN ? void 0 : KN.value) && void 0 !== NN ? NN : "",
          FN = (0, jV.e)(HN, HN.startsWith("/") ? (0, oV.e)() : [], jV.f.length),
          rN = HN.startsWith("/"),
          BN = rN ? jV.f.map(((NN, nN) => {
            var eN;
            return null !== (eN = FN[nN]) && void 0 !== eN ? eN : ""
          })) : uN;
        if ((0, pN.useEffect)((() => {
            sV.editor.setPhraseRow(BN, rN)
          })), (0, pN.useEffect)((() => {
            const NN = VN.current;
            if (NN) return NN.addEventListener("touchstart", pV, {
              passive: !1
            }), () => {
              NN.removeEventListener("touchstart", pV)
            }
          }), [eN.visible]), !eN.visible) return null;
        const jN = RV(eN),
          TN = KV(jN),
          hN = NN => "char" === NN.type ? LV(NN.char, eN.page, eN.shift) : "phrase" === NN.type ? BN[NN.phraseIndex] : (NN => {
            switch (NN) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === eN.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return CV[OV(eN.page, eN.accentsFirst)[NN]];
              case "space":
                return nN("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return nN("chat" === eN.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(NN.command),
          RN = NN => {
            sV.editor.pressKey(NN)
          };
        return (0, SN.jsxs)("div", {
          ref: VN,
          className: IN()(oe.k, "top" === eN.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: eN.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": jN.length,
            "--pad-keyboard-height": `${eN.maxHeightPx}px`
          },
          onPointerDown: vV,
          onMouseDown: pV,
          children: [(0, SN.jsx)(SV, {
            target: eN.target,
            label: eN.kind ? nN(MV[eN.kind]) : eN.target.placeholder || nN("controller:keyboardTargetText")
          }), (0, SN.jsx)("div", {
            className: "PadKeyboardRows",
            children: jN.map(((NN, nN) => (0, SN.jsx)("div", {
              className: IN()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === NN[0].type
              }),
              children: NN.map(((NN, ON) => {
                const VN = tN && eN.focus.row === nN && eN.focus.col === ON,
                  uN = "command" === NN.type ? yV.get(NN.command) : void 0;
                return (0, SN.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: NN.width / TN * 100 + "%"
                  },
                  children: (0, SN.jsxs)("div", {
                    className: IN()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: VN,
                      PadKeyboardKeyCommand: "command" === NN.type,
                      PadKeyboardKeyPhrase: "phrase" === NN.type,
                      PadKeyboardKeyActive: "command" === NN.type && "shift" === NN.command && "off" !== eN.shift,
                      PadKeyboardKeySubmit: "command" === NN.type && "submit" === NN.command
                    }),
                    role: "button",
                    onClick: () => {
                      RN({
                        row: nN,
                        col: ON
                      })
                    },
                    onTouchEnd: NN => {
                      var eN, tN;
                      NN.preventDefault(), eN = NN.changedTouches[0], tN = NN.currentTarget.getBoundingClientRect(), eN && eN.clientX >= tN.left && eN.clientX <= tN.right && eN.clientY >= tN.top && eN.clientY <= tN.bottom && RN({
                        row: nN,
                        col: ON
                      })
                    },
                    children: [(0, SN.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: hN(NN)
                    }), tN && uN && (0, SN.jsx)(GO, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, fN.h)(uN)
                    })]
                  })
                }, ON)
              }))
            }, nN)))
          })]
        })
      },
      SV = NN => {
        let {
          target: nN,
          label: eN
        } = NN;
        DV(nN);
        const tN = (0, pN.useRef)(null),
          ON = (0, pN.useRef)(null),
          VN = nN instanceof HTMLTextAreaElement;
        (0, pN.useLayoutEffect)((() => {
          const NN = tN.current,
            nN = ON.current;
          VN ? NN.scrollTop = nN.offsetTop - NN.clientHeight / 2 : NN.scrollLeft = nN.offsetLeft - NN.clientWidth / 2
        }));
        const {
          value: uN,
          start: KN,
          end: HN
        } = (0, EN.o)(nN), FN = "password" === nN.type ? "\u2022".repeat(uN.length) : uN;
        return (0, SN.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, SN.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: eN
          }), (0, SN.jsxs)("div", {
            ref: tN,
            className: IN()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: VN
            }),
            children: [(0, SN.jsx)("span", {
              children: FN.slice(0, KN)
            }), (0, SN.jsx)("span", {
              ref: ON,
              className: "PadKeyboardCaret"
            }), KN !== HN && (0, SN.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: FN.slice(KN, HN)
            }), (0, SN.jsx)("span", {
              children: FN.slice(HN)
            }), 0 === FN.length && nN.placeholder && nN.placeholder !== eN && (0, SN.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: nN.placeholder
            })]
          })]
        })
      };
    var kV = eN(1729),
      UV = eN(5893);
    const QV = function() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return nN.map(fN.h)
      },
      lV = (NN, nN) => {
        const eN = Ee(NN);
        return eN ? [{
          glyphs: [eN],
          labelKey: nN
        }] : []
      },
      xV = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      aV = "--pad-hint-bar-clearance",
      PV = "[data-pad-hint-bar-avoid]",
      EV = NN => {
        const nN = [];
        for (const eN of NN)(0, qN.q)(eN) && nN.push(eN.getBoundingClientRect());
        return nN
      },
      mV = NN => {
        if (!NN) return null;
        const nN = Lt(),
          eN = nN ? EV(((NN, nN) => {
            const eN = NN.closest(PV);
            return eN ? [eN] : ("popup" === nN ? document : NN).querySelectorAll(PV)
          })(nN.root, nN.layer.kind)) : [],
          tN = !nN || nN.root.hasAttribute("data-pad-shows-hud");
        if (((0, UV.i)(null === nN || void 0 === nN ? void 0 : nN.layer.kind, (0, UV.m)()) || tN) && eN.push(...EV(document.querySelectorAll(xV.join(",")))), 0 === eN.length) return null;
        const {
          width: ON,
          height: VN
        } = NN.getBoundingClientRect(), uN = window.innerHeight - 8, KN = (0, UV.q)(uN, {
          width: ON,
          height: VN
        }, window.innerWidth / 2, eN, 8);
        return KN === uN ? null : Math.round(window.innerHeight - KN)
      },
      WV = NN => {
        const nN = document.documentElement.style,
          eN = NN ? `${Math.round(window.innerHeight-NN.getBoundingClientRect().top)}px` : "";
        nN.getPropertyValue(aV) !== eN && (eN ? nN.setProperty(aV, eN) : nN.removeProperty(aV))
      },
      zV = () => {
        const {
          t: NN
        } = (0, ON.D)(), {
          hideButtonHints: nN
        } = (0, dN.o)(), eN = (0, LN.C)(), [tN, VN] = (0, pN.useState)(!1), [uN, FN] = (0, pN.useState)([]), [jN, TN] = (0, pN.useState)(null), hN = (0, pN.useRef)(null), RN = (0, pN.useRef)(null);
        (0, gO.e)(JV.d, (NN => {
          VN(NN)
        })), (0, gO.e)(UV.o, (() => {
          var NN;
          null === (NN = RN.current) || void 0 === NN || NN.call(RN)
        }));
        const XN = eN && !nN && !tN;
        return (0, pN.useEffect)((() => {
          if (!XN) return;
          let NN = null;
          const nN = () => {
            const nN = (() => {
                var NN;
                const nN = rN.e.getActiveConsumerName(),
                  eN = (0, UV.g)();
                if (eN) {
                  const NN = (0, fN.h)(eN),
                    nN = "emoteWheel" === eN && "wheel" === (0, dN.i)().emoteButton || !(0, BN.J)(rN.e.getLastFrame().values, NN) ? {
                      glyphs: QV("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [NN],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, fN.w)(NN)],
                    labelKey: "controller:wheelChoose"
                  }, nN, {
                    glyphs: QV("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const tN = Lt();
                if (!tN || "focus" !== nN && "cursor" !== nN) return (0, UV.e)(fN.h);
                const ON = [],
                  VN = {
                    glyphs: QV("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  uN = (0, xN.u)(tN.root),
                  KN = uN ? !(0, qN.x)(uN) : Boolean(tN.layer.close),
                  FN = !uN && tN.layer.closeLabelKey ? tN.layer.closeLabelKey : VN.labelKey,
                  LN = KN ? [{
                    ...VN,
                    labelKey: FN
                  }] : [],
                  jN = Me(tN.layer.kind) ? [{
                    glyphs: QV("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === nN) return ON.push({
                  glyphs: QV("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), ON.push({
                  glyphs: QV("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), ON.push(...LN), ON.push(...jN), ON.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), st() && ON.push({
                  glyphs: QV("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), ON;
                const TN = tO.getFocused();
                TN && (0, Mt.e)(TN) ? ON.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : TN && (0, xN.A)(TN) ? ON.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : ON.push({
                  glyphs: QV("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const hN = TN ? null === (NN = je(TN)) || void 0 === NN ? void 0 : NN.dataset.padSecondary : void 0;
                hN && ON.push({
                  glyphs: QV("menuSecondary"),
                  labelKey: hN
                }), ON.push(...null !== TN && void 0 !== TN && TN.closest("[data-pad-friends-column]") ? [VN] : LN), ON.push(...jN);
                const RN = "home" === tN.layer.kind;
                ze(tN.root) || !Se(tN.root) && !qe(tN) ? RN && ON.push({
                  glyphs: QV("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : ON.push({
                  glyphs: QV("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), RN && (ON.push(...lV("inventory", "controller:menusFriends")), hN || ON.push({
                  glyphs: QV("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), ON.push(...lV("pause", "controller:menusSettings")), ON.push(...lV("leaderboard", "controller:menusNotifications")));
                const XN = HN.d.get("openEverythingMenuName");
                return "inGame" === HN.d.get("gameState") && "popup" !== tN.layer.kind && null !== XN && ((0, re.n)(XN) ? ON.push(...lV("leaderboard", "controller:menusClose")) : XN !== fe.o.LOBBY_LEADERBOARD && ON.push(...lV("leaderboard", "controller:menusLobby"))), ON.push({
                  glyphs: QV("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), ON
              })(),
              eN = mV(hN.current),
              tN = ((NN, nN) => `${NN.map((NN=>`${NN.glyphs.join("+")}:${NN.labelKey}`)).join("|")}@${nN}`)(nN, eN);
            tN !== NN && (NN = tN, (0, KN.unstable_batchedUpdates)((() => {
              FN(nN), TN(eN)
            }))), WV(hN.current)
          };
          nN(), RN.current = nN;
          const eN = requestAnimationFrame(nN),
            tN = setInterval(nN, 150);
          return () => {
            RN.current = null, cancelAnimationFrame(eN), clearInterval(tN), WV(null)
          }
        }), [XN]), (0, pN.useLayoutEffect)((() => {
          if (!XN) return;
          if (0 === uN.length) return void WV(null);
          const NN = mV(hN.current);
          NN === jN ? WV(hN.current) : TN(NN)
        }), [XN, uN, jN]), XN && 0 !== uN.length ? (0, SN.jsx)("div", {
          ref: hN,
          className: "PadButtonHintBar SmallTextBold",
          style: null === jN ? void 0 : {
            bottom: jN
          },
          "aria-hidden": !0,
          children: uN.map((nN => (0, SN.jsxs)("div", {
            className: "PadButtonHint",
            children: [nN.glyphs.map((NN => (0, SN.jsx)(GO, {
              glyph: NN,
              className: "PadButtonHintGlyph"
            }, NN))), (0, SN.jsx)("span", {
              children: NN(nN.labelKey)
            })]
          }, nN.labelKey)))
        }) : null
      };
    var qV = eN(2161);
    const AV = [qN.c, "label", "[data-pad-slider]"].join(","),
      Nu = "data-pad-cursor-probe",
      nu = NN => {
        var nN;
        const eN = (NN => {
          const nN = [];
          for (let tN = NN; tN && tN !== document.body && tN !== document.documentElement && (nN.push(tN), !(nN.length > 8)); tN = tN.parentElement);
          const eN = document.documentElement.classList.contains(LN.w) ? nN[nN.length - 1] : void 0;
          null === eN || void 0 === eN || eN.setAttribute(Nu, "");
          try {
            return nN.map((NN => ({
              element: NN,
              cursor: getComputedStyle(NN).cursor
            })))
          } finally {
            null === eN || void 0 === eN || eN.removeAttribute(Nu)
          }
        })(NN);
        if ("pointer" !== (null === (nN = eN[0]) || void 0 === nN ? void 0 : nN.cursor)) return null;
        let tN = 0;
        for (; tN + 1 < eN.length && "pointer" === eN[tN + 1].cursor;) tN++;
        return eN[tN].element
      },
      eu = (NN, nN, eN, tN) => {
        const ON = tN.root.contains(NN) ? tN.root : null;
        for (let VN = NN; VN && VN !== document.body && VN !== document.documentElement; VN = VN.parentElement) {
          if (VN instanceof HTMLElement && bN(VN, nN) && yN(VN, nN, eN)) return VN;
          if (VN === ON) break
        }
        return "home" === tN.layer.kind || "gamePage" === tN.layer.kind ? ((NN, nN) => {
          const eN = document.scrollingElement;
          return eN instanceof HTMLElement && ![document.documentElement, document.body].some((nN => {
            const eN = getComputedStyle(nN),
              tN = "y" === NN ? eN.overflowY : eN.overflowX;
            return "hidden" === tN || "clip" === tN
          })) && yN(eN, NN, nN) ? eN : null
        })(nN, eN) : null
      };
    const tu = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, jN.b)(BN.v), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const NN = rN.e.register({
              name: "cursor",
              isActive: () => "cursor" === ct(),
              onFrame: NN => {
                this.onFrame(NN)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: NN => (0, rN.f)(NN) || NN === (0, fN.h)("menuConfirm") && (0, xN.B)((0, LN.e)())
            }),
            nN = (0, Vt.g)((NN => {
              const nN = NN.getRoot();
              nN && this.layerPoints.delete(nN), nN === this.layerRoot && (this.layerRoot = null)
            })),
            eN = FN.k.subscribe("appManagerUpdated|activeInputDevice", (NN => {
              "gamepad" !== NN && this.active && !this.hidden && this.hide()
            }));
          return () => {
            NN(), nN(), FN.k.unsubscribe(eN), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, LN.m)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.dr()
        }
        activate(NN) {
          this.active = !0, this.hidden = !1;
          const nN = Zt();
          !nN || nN.root && nN.root !== NN.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(NN), this.jumpTo(nN.point))
        }
        jumpTo(NN) {
          this.state = {
            x: NN.x,
            y: NN.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.dr())
        }
        onFrame(NN) {
          const nN = Lt();
          if (!nN) return;
          if (this.active || this.activate(nN), this.followPage(nN)) return;
          this.followLayer(nN);
          const eN = NN.wokeDevice ? (0, LN.e)() : null;
          if (eN && this.jumpTo(eN), !(0, LN.m)()) return void this.hide();
          const tN = (0, fN.h)("menuToggleCursor");
          if (NN.wasPressed(tN)) return rN.e.consumeButton(tN), void wt(this.getHandoff(null));
          if (this.handBackToFocus(NN)) return;
          const ON = (0, fN.h)("menuConfirm"),
            VN = (0, fN.h)("menuSecondary");
          if (NN.wasPressed((0, fN.h)("menuBack"))) return (0, xN.i)(nN.root) || (0, xN.e)(nN.root) || Bt(), void this.dr();
          if (nt(null, NN, nN)) return NN.wasReleased(ON) && this.press && (this.updateHit(!1), this.updateConfirm(NN, ON)), void this.dr();
          if (document.pointerLockElement) return void this.hide();
          const uN = ot() ? {
              x: 0,
              y: 0
            } : (NN => {
              const nN = (NN, nN) => (NN ? 1 : 0) - (nN ? 1 : 0);
              return {
                x: nN(NN.isHeld("Right"), NN.isHeld("Left")),
                y: nN(NN.isHeld("Down"), NN.isHeld("Up"))
              }
            })(NN),
            KN = (0, dN.i)().moveDeadzone,
            HN = ((NN, nN) => {
              const eN = (0, BN.j)(NN, YN(nN));
              return Math.hypot(eN.x, eN.y)
            })(NN.leftStick, KN) > 0 || 0 !== uN.x || 0 !== uN.y;
          if (this.hidden) {
            const nN = NN.wasPressed(ON),
              eN = NN.wasPressed(VN);
            if (!HN && !iN(NN.rightStick) && !nN && !eN && !NN.wokeDevice) return void this.dr();
            if (this.hidden = !1, this.updateHit(!1), nN || eN) return nN && (this.press = {
              kind: "ignored"
            }, NN.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.dr()
          }
          this.movePendingPageStart(HN);
          const FN = this.getPoint();
          this.state = JN(this.state, {
            stick: NN.leftStick,
            moveDeadzone: KN,
            dpad: uN,
            dtMs: NN.dtMs,
            cursorSpeedPercent: (0, dN.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const jN = this.state.x !== FN.x || this.state.y !== FN.y,
            TN = [ON, VN].some((nN => NN.wasPressed(nN) || NN.wasReleased(nN)));
          (jN || TN || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(jN), this.updateConfirm(NN, ON), this.updateSecondary(NN, VN), this.updateScroll(NN, nN), this.dr()
        }
        followPage(NN) {
          const nN = "home" === NN.layer.kind || "gamePage" === NN.layer.kind,
            eN = this.page;
          if (this.page = nN ? {
              key: (0, Vt.m)(NN.layer),
              root: NN.root
            } : null, !this.page || !eN || eN.root !== NN.root || eN.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(NN), "hybrid" === it()) return Yt = null, Rt = null, gt.lock(), !0;
          const {
            key: tN
          } = this.page;
          return this.pendingPageStart = {
            root: NN.root,
            key: tN,
            returning: tO.notePageEnteredByCursor(tN),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(NN) {
          const nN = this.pendingPageStart;
          if (!nN) return;
          if (NN || nN.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const eN = nN.returning ? tO.recallStop(nN.root, nN.key) : null;
          if (!eN && nN.returning && performance.now() - nN.enteredAtMs < 1e3) return;
          const tN = null !== eN && void 0 !== eN ? eN : tO.pickInitial(nN.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: nN.enteredAtMs
          });
          tN && (this.pendingPageStart = null, this.jumpTo((0, xN.w)(tN)))
        }
        setLayer(NN) {
          this.layerRoot = NN.root, this.layerOrder = NN.order
        }
        followLayer(NN) {
          var nN;
          if (NN.root === this.layerRoot) return;
          null !== (nN = this.layerRoot) && void 0 !== nN && nN.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const eN = this.layerPoints.get(NN.root),
            tN = eN && NN.order <= this.layerOrder ? eN : tO.getLayerStartPoint(NN.root);
          this.setLayer(NN), this.jumpTo(tN)
        }
        getHandoff(NN) {
          var nN;
          return {
            point: this.getPoint(),
            element: null !== (nN = this.interactive) && void 0 !== nN ? nN : this.findDraggedSliderNearby(),
            direction: NN
          }
        }
        findDraggedSliderNearby() {
          const NN = this.draggedSlider;
          if (null === NN || void 0 === NN || !NN.isConnected) return null;
          const nN = NN.getBoundingClientRect(),
            {
              y: eN
            } = this.getPoint();
          return eN >= nN.top - 40 && eN <= nN.bottom + 40 ? NN : null
        }
        handBackToFocus(NN) {
          if (!ot()) return !1;
          const nN = BN.B.find((nN => NN.wasPressed(nN)));
          return !!nN && (eN = this.getHandoff(nN), Yt = Tt(eN), Rt = null, gt.lock(), rN.e.handOffHeldInput(), !0);
          var eN
        }
        getAssistContext() {
          const NN = this.interactive;
          if (null === NN || void 0 === NN || !NN.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const nN = NN.getBoundingClientRect();
          if (nN.width > .4 * window.innerWidth || nN.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const eN = (0, dN.i)().cursorMagnetism && !(0, qV.d)(NN) && !NN.closest("[data-pad-slider]"),
            tN = this.magnet && this.magnet !== NN && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : nN;
          return {
            overInteractive: !0,
            magnetTarget: eN ? {
              x: tN.left + tN.width / 2,
              y: tN.top + tN.height / 2
            } : null
          }
        }
        updateHit(NN) {
          this.lastHitTestMs = performance.now();
          const nN = this.getPoint(),
            eN = document.elementFromPoint(nN.x, nN.y),
            tN = eN && !(0, hN.p)(eN) && (NN => {
              var nN;
              const eN = Lt();
              return !(eN && !eN.root.contains(NN) && !NN.closest(".tooltip-container")) || !(null !== (nN = document.getElementById("root")) && void 0 !== nN && nN.contains(NN))
            })(eN) ? eN : null;
          if (tN !== this.hit) return (0, xN.n)(this.hit, tN, nN), this.hit = tN, void this.setInteractive(tN ? (NN => {
            const nN = NN.closest(AV);
            if (nN) {
              var eN, tN;
              const NN = null !== (eN = null === (tN = nN.parentElement) || void 0 === tN ? void 0 : tN.closest("[data-pad-focusable]")) && void 0 !== eN ? eN : nN;
              return (0, qN.x)(NN) ? {
                element: null,
                magnet: null
              } : {
                element: NN,
                magnet: nN
              }
            }
            const ON = nu(NN);
            return {
              element: ON,
              magnet: ON
            }
          })(tN) : {
            element: null,
            magnet: null
          });
          NN && tN && (0, xN.n)(tN, tN, nN)
        }
        setInteractive(NN) {
          let {
            element: nN,
            magnet: eN
          } = NN;
          this.interactive = nN, this.magnet = eN
        }
        clearHover() {
          this.hit && (0, xN.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const NN = this.hit;
          if (!NN || (0, xN.A)(NN)) return {
            kind: "ignored"
          };
          const nN = (0, Mt.e)(NN),
            eN = NN.closest("[data-pad-slider]");
          return nN && eN ? {
            kind: "slider",
            slider: eN,
            adjuster: nN
          } : ((0, xN.o)(NN, this.getPoint()), {
            kind: "pointer",
            target: NN
          })
        }
        applySliderFraction(NN) {
          var nN;
          const eN = NN.slider.getBoundingClientRect(),
            tN = eN.height > eN.width,
            ON = null === (nN = NN.slider.querySelector("[data-pad-slider-handle]")) || void 0 === nN ? void 0 : nN.getBoundingClientRect(),
            VN = ON ? tN ? ON.height : ON.width : 0,
            uN = (tN ? eN.height : eN.width) - VN;
          if (uN <= 0) return;
          const KN = tN ? eN.bottom - VN / 2 - this.state.y : this.state.x - eN.left - VN / 2;
          NN.adjuster.setFraction(Math.max(0, Math.min(1, KN / uN)))
        }
        updateConfirm(NN, nN) {
          NN.wasPressed(nN) && (this.press = NN.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const eN = this.press;
          if (!eN) return;
          if (NN.isHeld(nN)) return "slider" === eN.kind && this.applySliderFraction(eN), void this.updateRepeat();
          this.press = null;
          const tN = this.repeated;
          if (this.endRepeat(), !NN.wasReleased(nN)) return void this.endPressWithoutClick(eN);
          const ON = this.getPoint(),
            VN = this.hit;
          if ("slider" === eN.kind && eN.adjuster.endDrag(), "pointer" === eN.kind) {
            const NN = null !== VN && void 0 !== VN ? VN : eN.target.isConnected ? eN.target : null;
            NN && (0, xN.q)(NN, ON);
            const nN = VN && eN.target.isConnected && !tN ? ((NN, nN) => {
              for (let eN = NN; eN; eN = eN.parentElement)
                if (eN.contains(nN)) return eN;
              return null
            })(eN.target, VN) : null;
            nN && (tO.noteCursorActivation(nN), (0, hN.d)(nN, new MouseEvent("click", (0, xN.G)(ON, 0, 0))), (0, xN.f)(nN), (0, xN.F)(nN) && (0, xN.E)(nN))
          }
        }
        beginRepeat() {
          var NN, nN, eN;
          const tN = null !== (NN = null === (nN = this.hit) || void 0 === nN ? void 0 : nN.closest("[data-pad-repeat]")) && void 0 !== NN ? NN : null;
          this.repeatStop = tN, this.repeatKey = null !== (eN = null === tN || void 0 === tN ? void 0 : tN.getAttribute("data-pad-repeat")) && void 0 !== eN ? eN : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const NN = this.repeatStop;
          if (!NN) return;
          const nN = this.hit;
          NN.isConnected && !(0, qN.x)(NN) && NN.getAttribute("data-pad-repeat") === this.repeatKey && nN && NN.contains(nN) ? NN.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, tO.noteCursorActivation(NN), (0, hN.d)(NN, new MouseEvent("click", (0, xN.G)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(NN) {
          "slider" === NN.kind && NN.adjuster.endDrag(), "pointer" === NN.kind && NN.target.isConnected && (0, xN.q)(NN.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(NN, nN) {
          NN.wasPressed(nN) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !NN.isHeld(nN) && (this.secondaryArmed = !1, NN.wasReleased(nN) && this.hit && (0, xN.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(NN, nN) {
          const eN = wN(NN.rightStick, NN.dtMs);
          if (0 === eN.x && 0 === eN.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + eN.x,
            y: this.scrollRemainder.y + eN.y
          };
          const tN = Math.trunc(this.scrollRemainder.x),
            ON = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - tN,
            y: this.scrollRemainder.y - ON
          };
          const VN = this.hit;
          if (!VN) return;
          let uN = !1;
          if (0 !== ON) {
            const NN = eu(VN, "y", ON > 0 ? 1 : -1, nN);
            NN && (NN.scrollBy({
              top: ON,
              behavior: "instant"
            }), uN = !0)
          }
          if (0 !== tN) {
            const NN = eu(VN, "x", tN > 0 ? 1 : -1, nN);
            NN && (NN.scrollBy({
              left: tN,
              behavior: "instant"
            }), uN = !0)
          }
          uN && (this.lastHitTestMs = -1 / 0)
        }
        dr() {
          PN.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Ou = () => {
        const NN = (0, pN.useMemo)((() => new QN), []),
          nN = (0, LN.C)();
        return (0, pN.useEffect)((() => {
          if (!nN) return;
          let eN = 0,
            tN = {
              of: null,
              atMs: 0,
              list: []
            };
          const ON = document.getElementsByClassName(yt),
            VN = NN => {
              for (const nN of [...ON]) nN !== NN && nN.classList.remove(yt)
            },
            uN = () => {
              var nN;
              eN = requestAnimationFrame(uN);
              const ON = (() => {
                const NN = tO.getFocused();
                if (tO.isActive() && null !== NN && void 0 !== NN && NN.isConnected) return NN;
                const nN = tu.getHighlighted();
                return null !== nN && void 0 !== nN && nN.isConnected ? nN : null
              })();
              VN(ON), ON && !ON.classList.contains(yt) && ON.classList.add(yt);
              const KN = null !== (nN = null === ON || void 0 === ON ? void 0 : ON.closest("[data-pad-reticle-box]")) && void 0 !== nN ? nN : ON;
              NN.show(KN ? ((NN, nN) => {
                let eN = NN.left,
                  tN = NN.top,
                  ON = NN.right,
                  VN = NN.bottom;
                for (const uN of nN) {
                  if (!uN) continue;
                  const NN = MN(uN);
                  eN = Math.max(eN, NN.left), tN = Math.max(tN, NN.top), ON = Math.min(ON, NN.right), VN = Math.min(VN, NN.bottom)
                }
                return ON <= eN || VN <= tN ? null : {
                  left: eN,
                  top: tN,
                  width: ON - eN,
                  height: VN - tN
                }
              })(KN.getBoundingClientRect(), (NN => {
                const nN = performance.now();
                return (tN.of !== NN || nN - tN.atMs > 500) && (tN = {
                  of: NN,
                  atMs: nN,
                  list: [GN(NN, "y"), GN(NN, "x")]
                }), tN.list
              })(KN)) : null)
            };
          return eN = requestAnimationFrame(uN), () => {
            cancelAnimationFrame(eN), VN(null), NN.hide()
          }
        }), [nN, NN]), (0, SN.jsx)(lN, {
          placer: NN,
          className: "PadFocusRing"
        })
      },
      Vu = (NN, nN) => {
        NN.style.transform = `translate3d(${nN.x}px, ${nN.y}px, 0)`, NN.classList.toggle("Visible", nN.visible), NN.classList.toggle("Pressed", nN.pressed)
      },
      uu = () => {
        const NN = (0, pN.useRef)(null);
        return (0, pN.useEffect)((() => {
          const nN = PN.subscribe((nN => {
            NN.current && Vu(NN.current, nN)
          }));
          return NN.current && Vu(NN.current, PN.get()), nN
        }), []), (0, SN.jsx)("div", {
          ref: NN,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, SN.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Ku = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Hu = "PadOverThirdParty",
      Fu = new Set(Ku.map((NN => NN.id))),
      fu = () => {
        const NN = Ku.map((NN => {
            let {
              id: nN,
              find: eN,
              startSelectors: tN
            } = NN;
            return (0, Vt.j)({
              id: nN,
              kind: "popup",
              getRoot: () => {
                const NN = eN(),
                  nN = NN ? ((NN, nN) => {
                    var eN;
                    for (const tN of nN) {
                      const nN = NN.querySelector(tN);
                      if (nN) return nN
                    }
                    return null !== (eN = [...NN.querySelectorAll("button")].find((NN => !NN.matches(".fc-cta-consent")))) && void 0 !== eN ? eN : null
                  })(NN, tN) : null;
                if (NN && nN && !nN.hasAttribute("data-pad-default-focus")) {
                  for (const nN of NN.querySelectorAll("[data-pad-default-focus]")) nN.removeAttribute("data-pad-default-focus");
                  for (const nN of NN.querySelectorAll("[data-pad-hint-bar-avoid]")) nN.removeAttribute("data-pad-hint-bar-avoid");
                  nN.setAttribute("data-pad-default-focus", ""), ((NN, nN) => {
                    let eN = NN;
                    for (let tN = NN.parentElement; tN && nN.contains(tN) && !(tN.getBoundingClientRect().height >= window.innerHeight / 2); tN = tN.parentElement) eN = tN;
                    return eN
                  })(nN, NN).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return NN
              },
              close: null,
              memoryKey: null
            })
          })),
          nN = document.documentElement,
          eN = uN.f.onFrame((() => {
            const NN = (0, LN.m)() ? Lt() : null,
              eN = !!NN && (tN = NN.layer, Fu.has(tN.id));
            var tN;
            nN.classList.contains(Hu) !== eN && nN.classList.toggle(Hu, eN)
          }));
        return () => {
          for (const nN of NN) nN();
          eN(), nN.classList.remove(Hu)
        }
      },
      ru = "PadLargePointer",
      du = () => {
        (0, pN.useEffect)((() => {
          const NN = (0, hN.i)(document.body),
            nN = tO.install(),
            eN = tu.install(),
            tN = fu();
          return () => {
            NN(), nN(), eN(), tN()
          }
        }), []);
        const {
          largePointer: NN
        } = (0, dN.o)(), nN = (0, kV.x)() && NN;
        return (0, pN.useEffect)((() => {
          if (nN) return document.documentElement.classList.add(ru), () => {
            document.documentElement.classList.remove(ru)
          }
        }), [nN]), (0, KN.createPortal)((0, SN.jsxs)(SN.Fragment, {
          children: [(0, SN.jsx)(zV, {}), (0, SN.jsx)(Ou, {}), (0, SN.jsx)(uu, {})]
        }), document.body)
      };
    var Lu = eN(11594),
      Bu = eN(11617),
      ju = eN(11597);
    eN(11649);
    const Tu = (NN, nN) => {
        const [eN, tN] = (0, pN.useState)(!1), [ON, VN] = (0, pN.useState)(null), uN = (0, pN.useRef)(null), KN = (0, pN.useCallback)((NN => {
          uN.current = NN, VN(NN)
        }), []), HN = (0, pN.useCallback)((() => {
          tN(!1), KN(null)
        }), [KN]), fN = (0, pN.useCallback)((() => {
          tN(!0)
        }), []), rN = (0, pN.useCallback)(((NN, nN) => {
          KN((0, ju.C)(NN, nN, uN.current))
        }), [KN]);
        (0, pN.useLayoutEffect)((() => (nN(eN), (0, UV.x)(NN, eN), FN.k.dr(UV.o), () => {
          nN(!1), (0, UV.x)(NN, !1), FN.k.dr(UV.o)
        })), [eN, NN, nN]), (0, gO.e)("appManagerUpdated|activeInputDevice", (NN => {
          "gamepad" !== NN && HN()
        })), (0, gO.e)("appManagerUpdated|gameState", (NN => {
          "inGame" !== NN && HN()
        }));
        const dN = () => {
          (0, re.s)() && HN()
        };
        return (0, gO.e)("appManagerUpdated|openEverythingMenuName", dN), (0, gO.e)("appManagerUpdated|openInGameMenuName", dN), {
          open: eN,
          picked: ON,
          pickedRef: uN,
          show: fN,
          aim: rN,
          close: HN
        }
      },
      hu = NN => {
        let {
          className: nN,
          slotCount: eN,
          picked: tN,
          slotLabel: ON,
          renderSlot: VN,
          centre: uN
        } = NN;
        const KN = Array.from({
          length: eN
        }, ((NN, nN) => nN));
        return (0, SN.jsx)("div", {
          className: IN()("EmoteWheelOverlay PadRadialWheel", nN),
          children: (0, SN.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ju.q + "rem",
              height: 2 * ju.q + "rem"
            },
            children: [(0, SN.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ju.j} ${ju.j}`,
              children: [KN.map((NN => (0, SN.jsx)("path", {
                d: (0, ju.s)(NN, eN, ju.g, ju.h, ju.i),
                className: IN()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: NN === tN
                }),
                "aria-label": ON(NN)
              }, NN))), (0, SN.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ju.g,
                cy: ju.g,
                r: ju.i
              }), (0, SN.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ju.g,
                cy: ju.g,
                r: ju.h
              }), null !== tN && (0, SN.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ju.s)(tN, eN, ju.g, ju.h, ju.i)
              })]
            }), KN.map((NN => {
              const nN = (0, ju.y)(NN, eN);
              return (0, SN.jsx)("div", {
                className: IN()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: NN === tN
                }),
                style: {
                  left: `calc(50% + ${ju.d*Math.cos(nN)}rem)`,
                  top: `calc(50% + ${ju.d*Math.sin(nN)}rem)`
                },
                "aria-hidden": !0,
                children: VN(NN)
              }, NN)
            })), (0, SN.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: uN
            })]
          })
        })
      },
      Ru = jV.f.length,
      Xu = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = Tu("chat", Ce.t), eN = (0, cV.t)();
        return (0, gO.e)(Ce.r, (() => {
          nN.open || (0, Lu.g)() || (0, Bu.n)() || "inGame" !== HN.d.get("gameState") || (0, re.s)() || !(0, oe.b)() || nN.show()
        })), (0, gO.e)(Ce.h, (NN => {
          nN.open && nN.aim(NN, Ru)
        })), (0, gO.e)(Ce.n, (() => {
          var NN;
          if (!nN.open) return;
          const tN = nN.pickedRef.current;
          null !== tN ? jV.j.claim(performance.now()) && (nN.close(), null === (NN = (0, oe.b)()) || void 0 === NN || NN.sendLine(eN[tN])) : nN.close()
        })), (0, gO.e)(Ce.j, nN.close), nN.open ? (0, SN.jsx)(hu, {
          className: "QuickChatWheel",
          slotCount: Ru,
          picked: nN.picked,
          slotLabel: NN => eN[NN],
          renderSlot: NN => eN[NN],
          centre: null !== nN.picked ? eN[nN.picked] : NN("controller:quickChatPick")
        }) : null
      },
      Yu = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = Tu("actionButton", Bu.q), [eN, tN] = (0, pN.useState)([]);
        if ((0, gO.e)(Bu.i, (NN => {
            nN.open || (0, Lu.g)() || (0, Ce.d)() || "inGame" !== HN.d.get("gameState") || (0, re.s)() || (tN(NN), nN.show())
          })), (0, gO.e)(Bu.b, (NN => {
            nN.open && nN.aim(NN, eN.length)
          })), (0, gO.e)(Bu.e, (() => {
            if (!nN.open) return;
            const NN = nN.pickedRef.current;
            nN.close(), null !== NN && FN.k.dr(Bu.m, eN[NN])
          })), (0, gO.e)(Bu.c, nN.close), !nN.open) return null;
        const VN = null !== nN.picked ? eN[nN.picked] : null;
        return (0, SN.jsx)(hu, {
          className: "ActionWheel",
          slotCount: eN.length,
          picked: nN.picked,
          slotLabel: nN => {
            const tN = eN[nN];
            return "reload" === tN.kind ? NN("controller:gameplayReload") : "customButton" === tN.kind ? tN.description || tN.icon : "touchButton" === tN.kind && "string" === typeof tN.label ? tN.label : ""
          },
          renderSlot: NN => (0, SN.jsx)(cO, {
            action: eN[NN]
          }),
          centre: VN ? (0, SN.jsx)(cO, {
            action: VN
          }) : NN("controller:actionWheelPick")
        })
      };
    var gu = eN(125);
    const Ju = () => ((0, pN.useEffect)((() => {
        var NN, nN;
        const eN = (0, hN.i)(document.getElementById("root")),
          tN = (0, LN.h)(),
          ON = (() => {
            const NN = [FN.k.subscribe(uO.e, (() => {
                fO("blockBreak")
              })), FN.k.subscribe("damagedByOtherPlayer", (0, VO.e)((() => {
                fO("damage")
              }))), FN.k.subscribe("yourAttackHit", (0, VO.e)((NN => {
                let {
                  hitSelf: nN
                } = NN;
                nN || fO("hit")
              })))],
              nN = uN.f.onActivePadChanged((NN => {
                NN && fO("connect")
              }));
            return () => {
              for (const nN of NN) FN.k.unsubscribe(nN);
              nN()
            }
          })(),
          VN = (() => {
            const NN = new TO({
              getVisitId: jO.getVisitSessionId,
              peekVisitId: jO.peekVisitSessionId,
              readReportedVisitId: () => {
                const NN = BO.i.getItem(hO);
                return "string" === typeof NN ? NN : null
              },
              writeReportedVisitId: NN => {
                BO.i.setItem(hO, NN)
              },
              isPadActive: LN.m,
              getPadFamily: () => {
                var NN, nN;
                return null !== (NN = null === (nN = uN.f.getActivePad()) || void 0 === nN ? void 0 : nN.family) && void 0 !== NN ? NN : null
              },
              canReport: dO.isBloxdGa4Ready,
              getInputType: LO.b,
              Yr: dO.logControllerUsedToGtag
            });
            let nN = 0,
              eN = null;
            const tN = ON => {
                null === eN && ("notReady" !== NN.check(ON) || null !== eN || nN >= 20 || (nN++, eN = setTimeout((() => {
                  eN = null, tN(!1)
                }), 3e3)))
              },
              ON = FN.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                tN(!0)
              })),
              VN = (0, jO.onVisitStarted)((() => {
                nN = 0, tN(!0)
              }));
            return () => {
              FN.k.unsubscribe(ON), VN(), null !== eN && clearTimeout(eN)
            }
          })(),
          KN = uN.f.onFrame(((NN, nN, eN) => {
            const tN = (0, LN.s)(NN, eN);
            rN.e.dispatch(NN, nN, tN)
          }));
        let fN = null !== (NN = null === (nN = uN.f.getActivePad()) || void 0 === nN ? void 0 : nN.family) && void 0 !== NN ? NN : null;
        const BN = uN.f.onActivePadChanged((NN => {
            var nN, eN;
            (rN.e.reset(), (0, LN.x)(), FN.k.dr(uN.c, NN), (null !== (nN = null === NN || void 0 === NN ? void 0 : NN.family) && void 0 !== nN ? nN : null) !== fN) && (fN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.family) && void 0 !== eN ? eN : null, FN.k.dr(dN.d, (0, dN.i)()));
            !NN && (0, LN.m)() && (0, LN.y)(HN.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          jN = () => {
            "visible" !== document.visibilityState && rN.e.clear()
          },
          TN = () => {
            rN.e.clear()
          };
        document.addEventListener("visibilitychange", jN), window.addEventListener("blur", TN), uN.f.start(), (0, rO.k)();
        const RN = null;
        return () => {
          eN(), tN(), ON(), VN(), KN(), BN(), document.removeEventListener("visibilitychange", jN), window.removeEventListener("blur", TN), uN.f.stop(), null === RN || void 0 === RN || RN()
        }
      }), []), (0, SN.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, SN.jsx)(vO, {}), (0, SN.jsx)(PO, {}), (0, SN.jsx)(EO, {}), (0, SN.jsx)(IV, {}), (0, SN.jsx)(du, {}), (0, SN.jsx)(Xu, {}), (0, SN.jsx)(Yu, {})]
      })),
      iu = () => gu.featureFlags.useControllerSupport ? (0, SN.jsx)(Ju, {}) : null;
    var wu = eN(10960),
      Zu = eN(11653);
    const bu = new Set(rO.j),
      Gu = NN => `${Zu.m}${(0,dN.l)()}/${NN}`,
      su = NN => {
        if (!(0, Zu.i)(NN)) return null;
        const [nN, eN] = NN.slice(Zu.m.length).split("/");
        return (0, wu.e)(nN) && bu.has(eN) ? (0, rO.g)(nN, eN) : null
      };
    var cu = eN(11655);
    const ou = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, LN.C)(), {
          gameState: eN,
          isUiHidden: tN
        } = (0, HN.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: VN,
          sneakMode: uN
        } = (0, dN.o)(), [KN, FN] = (0, pN.useState)(cu.e);
        return (0, gO.e)(pO.v, FN), nN && !tN && "inGame" === eN && KN ? (0, SN.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!VN && (0, SN.jsx)(GO, {
            glyph: (0, fN.h)("toggle" === uN ? "sneak" : "sneakToggle")
          }), (0, SN.jsx)("span", {
            children: NN("controller:gameplaySneaking")
          })]
        }) : null
      },
      yu = 12,
      Cu = NN => {
        let {
          trigger: nN,
          className: eN,
          children: tN
        } = NN;
        const ON = (0, pN.useRef)(null);
        return (0, pN.useEffect)((() => {
          let NN = 0;
          const eN = GN(nN, "y"),
            tN = () => {
              NN = requestAnimationFrame(tN);
              const VN = ON.current;
              if (!VN || null === nN || void 0 === nN || !nN.isConnected) return;
              const {
                left: uN,
                top: KN
              } = function(NN, nN, eN) {
                let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const VN = NN.left + NN.width / 2,
                  uN = Math.max(yu, eN.width - yu - nN.width),
                  KN = Math.min(Math.max(VN - nN.width / 2, yu), uN),
                  HN = eN.height - tN;
                let FN = 0,
                  fN = HN;
                if (ON) {
                  const NN = Math.max(0, ON.top),
                    tN = Math.min(HN, ON.bottom);
                  tN - NN >= Math.max(eN.height / 2, nN.height + 24) && (FN = NN, fN = tN)
                }
                const rN = NN.top + NN.height / 2 < (FN + fN) / 2 ? fN - yu - nN.height : FN + yu;
                return {
                  left: KN,
                  top: Math.max(yu, rN)
                }
              }(nN.getBoundingClientRect(), {
                width: VN.offsetWidth,
                height: VN.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(aV)) || 0, null !== eN && void 0 !== eN && eN.isConnected ? eN.getBoundingClientRect() : null);
              VN.style.transform = `translate3d(${Math.round(uN)}px, ${Math.round(KN)}px, 0)`, VN.style.visibility = "visible"
            };
          return tN(), () => {
            cancelAnimationFrame(NN)
          }
        }), [nN]), (0, SN.jsx)("div", {
          ref: ON,
          className: eN,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: tN
        })
      };
    var Mu = eN(1709),
      Du = eN(11658),
      pu = eN(1797),
      vu = eN(4050),
      Iu = eN(11664),
      Su = eN(11670);
    const ku = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      Uu = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, LN.C)(), eN = (0, Du.d)(), tN = (0, lO.k)("_tasks"), VN = (0, lO.k)("_availableLeaderboards");
        if (!nN) return null;
        const uN = (NN => {
          let {
            hasShop: nN,
            hasTasksOrLeaderboards: eN,
            canInvite: tN
          } = NN;
          const ON = [];
          return nN && ON.push("shop"), eN && ON.push("tasks"), tN && ON.push("invite"), ON.push("leave"), ON
        })({
          hasShop: eN,
          hasTasksOrLeaderboards: !(!tN && !VN),
          canInvite: (0, vu.b)()
        });
        return (0, SN.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: uN.map((nN => {
            const {
              icon: eN,
              labelKey: tN
            } = ku[nN], ON = "leave" === nN ? pu.T : pu.f;
            return (0, SN.jsx)(ON, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (NN => {
                  switch (NN) {
                    case "shop":
                      return FN.k.dr(Su.k), void HN.d.set({
                        openEverythingMenuName: fe.o.SHOP
                      });
                    case "tasks":
                      return void FN.k.dr("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, vu.d)();
                    case "leave":
                      (0, Iu.e)()
                  }
                })(nN)
              },
              children: (0, SN.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, SN.jsx)(Mu.d, {
                  name: eN
                }), (0, SN.jsx)("span", {
                  children: NN(tN)
                })]
              })
            }, nN)
          }))
        })
      };
    var Qu = eN(2400);
    const lu = BN.z,
      xu = ["forward", "backward", "left", "right", "sprint"],
      au = NN => NN.ctrlKey || NN.altKey || "Alt" === NN.key || "ArrowUp" === NN.key || "ArrowDown" === NN.key || "Tab" === NN.code || "/" === NN.key || "Slash" === NN.code;
    class Pu {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(BN.W).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(NN) {
        this.armed = NN
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || nN ? !NN.repeat && this.swallowedKeys.delete(NN.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(NN.code),
          continues: !1
        } : "Escape" === NN.key || NN.repeat && !this.swallowedKeys.has(NN.code) ? {
          swallow: !1,
          continues: !1
        } : eN ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(NN.code), {
          swallow: !0,
          continues: (0, LN.l)(NN)
        })
      }
      onKeyUp(NN) {
        return this.swallowedKeys.delete(NN.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ON = (0, BN.t)(NN.values, this.previousHeld),
          VN = null === eN ? -1 : (0, BN.n)(eN),
          uN = VN >= 0 && ON[VN] && !this.previousHeld[VN],
          KN = ON.some(((NN, nN) => NN && !this.previousHeld[nN] && nN !== VN)),
          HN = Math.hypot(NN.leftStick.x, NN.leftStick.y) >= lu,
          FN = Math.hypot(NN.rightStick.x, NN.rightStick.y) >= lu,
          fN = HN && !this.leftStickWasPressed || FN && !this.rightStickWasPressed;
        this.previousHeld = ON, this.leftStickWasPressed = HN, this.rightStickWasPressed = FN;
        let rN = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, rN = !0);
        const dN = !nN && uN && !tN,
          LN = !dN && this.armed && !nN && (KN || fN);
        return (dN || LN) && (this.consumeNextFrame = !0, this.consumeAfterContinue = LN, rN = !0), {
          continues: LN,
          back: dN,
          consumeHeld: rN
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Eu = new Set([...Qu.k, ...Qu.z]),
      mu = NN => ((NN, nN, eN) => {
        const tN = Object.keys(nN).filter((tN => !eN.has(tN) && nN[tN].includes(NN)));
        return tN.length > 0 && tN.every((NN => xu.includes(NN)))
      })(NN, Qu.s, Eu),
      Wu = (NN, nN, eN) => {
        const tN = new Pu,
          ON = NN => {
            if (!NN.isTrusted) return;
            const {
              swallow: eN,
              continues: ON
            } = tN.onKeyDown(NN, !(0, LN.K)(NN) || (0, OO.h)() || (0, re.s)(), mu(NN.code));
            eN && (NN.stopImmediatePropagation(), au(NN) && NN.preventDefault()), ON && ((0, LN.y)("keyboardMouse"), nN())
          },
          VN = NN => {
            NN.isTrusted && tN.onKeyUp(NN) && (NN.stopImmediatePropagation(), au(NN) && NN.preventDefault())
          },
          KN = () => {
            tN.forgetKeys()
          };
        window.addEventListener("keydown", ON, !0), window.addEventListener("keyup", VN, !0), window.addEventListener("blur", KN);
        const HN = uN.f.onFrame((NN => {
            const ON = rN.e.getActiveConsumerName(),
              VN = eN(),
              uN = VN ? (0, fN.h)("menuBack") : null,
              KN = null !== ON && "gameplay" !== ON,
              {
                continues: HN,
                back: FN,
                consumeHeld: BN
              } = tN.onPadFrame(NN, KN, uN, (0, LN.q)(NN));
            if (BN) {
              const NN = (0, dN.i)().swapSticks ? "right" : "left";
              rN.e.consumeAllHeld(tN.consumeLeavesMoveStick() ? NN : null)
            }
            FN ? null === VN || void 0 === VN || VN() : HN && nN()
          })),
          FN = (0, OO.j)(`pressToContinue:${NN}`, (() => tN.blocksGameplay()));
        return {
          setArmed: NN => {
            tN.setArmed(NN)
          },
          dispose: () => {
            window.removeEventListener("keydown", ON, !0), window.removeEventListener("keyup", VN, !0), window.removeEventListener("blur", KN), HN(), FN()
          }
        }
      };
    var zu = eN(7421),
      qu = eN(5900),
      Au = eN(5573),
      NK = eN(10969);
    const nK = NN => {
        let {
          text: nN
        } = NN;
        return (0, SN.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: nN
        })
      },
      eK = NN => {
        let {
          label: nN,
          hint: eN,
          options: tN,
          value: VN,
          onChange: uN
        } = NN;
        const {
          t: KN
        } = (0, ON.D)();
        return (0, SN.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, SN.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, SN.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, SN.jsx)("div", {
                className: "SliderText",
                children: nN
              }), eN && (0, SN.jsx)("div", {
                className: "ControllerSettingsHint",
                children: eN
              })]
            }), (0, SN.jsx)(Au.c, {
              options: tN.map((NN => ({
                label: "label" in NN ? NN.label : KN(NN.labelKey),
                value: NN.value
              }))),
              value: VN,
              onChange: NN => {
                uN(NN.value)
              }
            })]
          })
        })
      },
      tK = NN => {
        let {
          settingKey: nN,
          label: eN,
          range: tN,
          format: ON
        } = NN;
        const VN = (0, dN.o)();
        return (0, SN.jsx)(zu.i, {
          name: eN,
          min: tN.min,
          max: tN.max,
          step: tN.step,
          padStep: tN.step,
          initValue: VN[nN],
          format: ON,
          onChange: NN => {
            (0, dN.n)({
              [nN]: (0, NK.A)(NN, tN)
            })
          }
        })
      };
    var OK = eN(11674),
      VK = eN(11679);
    const uK = NN => NN instanceof DOMException && ("SecurityError" === NN.name || "NotAllowedError" === NN.name),
      KK = NN => {
        const [nN] = [...NN.controllers].sort(((NN, nN) => VK.j[NN] - VK.j[nN]));
        return VK.h[nN]
      },
      HK = NN => {
        (0, OK.c)().allowPhoneMotion().catch((nN => {
          NN && uK(nN) ? NN() : console.warn("Could not enable the motion sensor", nN)
        }))
      },
      FK = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      fK = NN => {
        let {
          status: nN
        } = NN;
        const {
          t: eN
        } = (0, ON.D)(), [tN, VN] = (0, pN.useState)(null), uN = `${nN.controllers.join(",")}|${nN.phoneMotion}`;
        (0, pN.useEffect)((() => {
          VN(null)
        }), [uN]);
        const KN = () => {
          (0, OK.c)().connectController().then((NN => {
            VN(NN > 0 ? "openFailed" : null)
          })).catch((NN => {
            uK(NN) ? VN("needsClick") : console.warn("Could not connect motion controller", NN)
          }))
        };
        if (nN.hidSupported) {
          let NN = eN("controller:settingsGyroConnectHint");
          return "needsClick" === tN ? NN = eN("controller:settingsGyroConnectNeedsClick") : "openFailed" === tN ? NN = eN("controller:settingsGyroOpenFailed") : nN.controllers.length > 0 && (NN = eN("controller:settingsGyroConnected", {
            name: KK(nN)
          })), (0, SN.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, SN.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, SN.jsx)("div", {
                className: "ControllerSettingsHint",
                children: NN
              }), (0, SN.jsx)(pu.f, {
                onClick: KN,
                children: eN("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === nN.phoneMotion) return (0, SN.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, SN.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === tN && (0, SN.jsx)("div", {
              className: "ControllerSettingsHint",
              children: eN("controller:settingsGyroAllowNeedsTap")
            }), (0, SN.jsx)(pu.f, {
              onClick: () => {
                HK((() => {
                  VN("needsTap")
                }))
              },
              children: eN("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const HN = FK[nN.phoneMotion];
        return HN ? (0, SN.jsx)("div", {
          className: "ControllerSettingsHint",
          children: eN(HN)
        }) : null
      },
      rK = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, dN.o)(), eN = (0, OK.e)(), tN = (0, LN.G)(), VN = !eN.hidSupported && eN.phoneSupported && !eN.padConnected, uN = (eN.hidSupported || eN.phoneSupported) && !VN, KN = (0, fN.h)("pause");
        return (0, SN.jsxs)(SN.Fragment, {
          children: [(0, SN.jsx)(nK, {
            text: NN("controller:settingsGyro")
          }), VN && (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NN("controller:settingsGyroPhoneNeedsController")
          }), !uN && !VN && (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NN(eN.hidBlocked || eN.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), uN && (0, SN.jsx)(zu.e, {
            label: NN(eN.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: nN.gyroAiming,
            onClick: NN => {
              var nN, eN;
              (0, dN.n)({
                gyroAiming: NN
              });
              const tN = null === (nN = null === (eN = navigator.userActivation) || void 0 === eN ? void 0 : eN.isActive) || void 0 === nN || nN;
              if (!NN || !tN) return;
              const ON = (0, OK.c)(),
                VN = ON.getStatus();
              VN.hidSupported ? ON.connectControllerIfNoneGranted().catch((NN => {
                console.warn("Motion controller picker unavailable", NN)
              })) : "needsPermission" === VN.phoneMotion && HK()
            },
            circleInfoText: NN(eN.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), uN && eN.hidSupported && (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NN("controller:settingsGyroSteamHint")
          }), uN && nN.gyroAiming && (0, SN.jsxs)(SN.Fragment, {
            children: [(0, SN.jsx)(fK, {
              status: eN
            }), (0, SN.jsx)(tK, {
              settingKey: "gyroSensitivity",
              label: NN("controller:settingsGyroSensitivity"),
              range: NK.T,
              format: NK.O
            }), (0, SN.jsx)(eK, {
              label: NN("controller:settingsGyroActivation"),
              hint: "aiming" === nN.gyroActivation && (0, SN.jsx)(qu.e, {
                text: NN("controller:settingsGyroAimingHint", {
                  button: qu.i
                }),
                glyph: (0, fN.h)("use")
              }),
              options: NK.Q,
              value: nN.gyroActivation,
              onChange: NN => {
                (0, dN.n)({
                  gyroActivation: NN
                })
              }
            }), "button" === nN.gyroActivation && (0, SN.jsx)(eK, {
              label: NN("controller:settingsGyroButton"),
              hint: NN("controller:settingsGyroButtonHint"),
              options: NK.u.filter((NN => NN !== KN || NN === nN.gyroButton)).map((NN => ({
                label: bO(tN, NN),
                value: NN
              }))),
              value: nN.gyroButton,
              onChange: NN => {
                (0, dN.n)({
                  gyroButton: NN
                })
              }
            })]
          })]
        })
      };
    var dK = eN(2017);
    const LK = () => {
      const {
        t: NN
      } = (0, ON.D)(), nN = (0, dN.o)(), eN = (0, LN.G)();
      return (0, SN.jsxs)(SN.Fragment, {
        children: [(0, SN.jsx)(nK, {
          text: NN("controller:settingsAccessibility")
        }), (0, SN.jsx)(zu.e, {
          label: NN("controller:settingsSwapConfirmBack"),
          checked: (0, fN.E)(nN.swapConfirmBack, eN),
          onClick: NN => {
            (0, dN.n)({
              swapConfirmBack: NN === (0, fN.E)(null, eN) ? null : NN
            }), dK.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: NN("controller:settingsSwapConfirmBackInfo")
        }), (0, SN.jsx)(eK, {
          label: NN("controller:settingsButtonRepeat"),
          hint: NN("controller:settingsButtonRepeatHint"),
          options: NK.r,
          value: nN.buttonRepeat,
          onChange: NN => {
            (0, dN.n)({
              buttonRepeat: NN
            })
          }
        }), (0, SN.jsx)(eK, {
          label: NN("controller:settingsTapHoldTime"),
          hint: NN("controller:settingsTapHoldTimeHint"),
          options: NK.sb,
          value: nN.tapHoldTime,
          onChange: NN => {
            (0, dN.n)({
              tapHoldTime: NN
            })
          }
        }), (0, SN.jsx)(eK, {
          label: NN("controller:settingsEmoteButton"),
          hint: NN("wheel" === nN.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: NK.J,
          value: nN.emoteButton,
          onChange: NN => {
            (0, dN.n)({
              emoteButton: NN
            })
          }
        }), (0, SN.jsx)(eK, {
          label: NN("controller:settingsAttackMode"),
          hint: NN("toggle" === nN.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: NK.q,
          value: nN.attackMode,
          onChange: NN => {
            (0, dN.n)({
              attackMode: NN
            })
          }
        }), (0, SN.jsx)(zu.e, {
          label: NN("controller:settingsLargePointer"),
          checked: nN.largePointer,
          onClick: NN => {
            (0, dN.n)({
              largePointer: NN
            })
          },
          circleInfoText: NN("controller:settingsLargePointerInfo")
        })]
      })
    };
    var BK = eN(11685);
    const jK = new class {
        constructor(NN) {
          this.router = NN, this.current = null
        }
        claim(NN, nN) {
          const eN = this.current;
          eN && (this.current = null, eN.release(), eN.onTakenOver());
          const tN = this.router.register({
              ...NN,
              name: "capture"
            }),
            ON = {
              release: tN,
              onTakenOver: nN
            };
          return this.current = ON, () => {
            this.current === ON && (this.current = null), tN()
          }
        }
      }(rN.e),
      TK = NN => {
        (0, pN.useEffect)((() => {
          if (!NN) return;
          const nN = NN();
          let eN = !1;
          const tN = () => {
              eN || (eN = !0, nN.onEnd())
            },
            ON = jK.claim({
              isActive: () => !eN,
              onFrame: NN => {
                nN.onFrame(NN, tN)
              }
            }, tN),
            VN = void 0 === nN.timeoutMs ? void 0 : window.setTimeout(tN, nN.timeoutMs),
            uN = NN => {
              "Escape" === NN.key && (NN.preventDefault(), NN.stopPropagation(), tN())
            };
          return window.addEventListener("keydown", uN, !0), () => {
            eN = !0, ON(), window.clearTimeout(VN), window.removeEventListener("keydown", uN, !0)
          }
        }), [NN])
      },
      hK = NN => {
        let {
          row: nN,
          capturing: eN,
          onCapture: tN,
          holdFillRef: VN,
          onRebind: uN,
          swapped: KN
        } = NN;
        const {
          t: HN
        } = (0, ON.D)();
        if ("fixed" === nN.kind) return (0, SN.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, SN.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, SN.jsx)("div", {
              className: "ControlName",
              children: HN(nN.labelKey)
            }), (0, SN.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, SN.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, SN.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, SN.jsx)(GO, {
                    glyph: "move" === nN.stick ? (0, fN.r)() : (0, fN.p)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: FN
        } = nN, rN = (0, fN.h)(FN), dN = (0, fN.i)(FN), LN = rN !== dN && (0, fN.e)(FN, dN);
        return (0, SN.jsxs)("div", {
          className: IN()("ControlRow PadControlRow", {
            Capturing: eN
          }),
          children: [(0, SN.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, SN.jsx)("div", {
              className: "ControlName",
              children: HN(NK.k[FN])
            }), (0, SN.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!eN && (0, SN.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, SN.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tN(FN)
                  },
                  children: (0, SN.jsx)(GO, {
                    glyph: rN
                  })
                }), LN && (0, SN.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: HN("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    uN(FN, dN)
                  },
                  children: (0, SN.jsx)(Mu.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), eN && (0, SN.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, SN.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, SN.jsx)("span", {
                    children: HN("controller:settingsCapturePrompt")
                  }), (0, SN.jsx)("div", {
                    ref: VN,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, SN.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tN(null)
                  },
                  children: "\xd7"
                })]
              }), eN && (0, SN.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, SN.jsx)(qu.e, {
                  text: HN((0, fN.e)(FN, (0, fN.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: qu.i
                  }),
                  glyph: (0, fN.h)("menuBack")
                })
              })]
            })]
          }), KN.map((NN => (0, SN.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, SN.jsx)(qu.e, {
              text: HN("controller:settingsSwapNotice", {
                action: HN(NK.k[NN]),
                button: qu.i
              }),
              glyph: (0, fN.h)(NN)
            })
          }, NN))), eN && (0, SN.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${NK.x}ms`
            }
          })]
        })
      },
      RK = [],
      XK = NN => {
        let {
          layoutSetting: nN
        } = NN;
        const {
          t: eN
        } = (0, ON.D)(), tN = (0, dN.o)();
        (0, LN.G)();
        const VN = (0, pN.useRef)(null),
          [uN, KN] = (0, pN.useState)(null),
          HN = (0, pN.useCallback)(((NN, nN) => {
            const eN = (0, dN.i)().bindings;
            (0, fN.B)(NN, nN);
            const tN = (0, fN.s)(eN, NN);
            KN(tN.length > 0 ? {
              action: NN,
              swapped: tN
            } : null)
          }), []),
          [FN, jN] = ((NN, nN) => {
            const [eN, tN] = (0, pN.useState)(null), ON = (0, pN.useMemo)((() => eN ? () => {
              const ON = (0, fN.h)("menuBack"),
                VN = new NK.e(ON, (0, fN.h)("menuConfirm"), (NN => (0, fN.e)(eN, NN)));
              return {
                onFrame: (tN, uN) => {
                  var KN;
                  const HN = tN.frame.timestampMs,
                    FN = VN.update({
                      ...tN,
                      isDown: NN => (0, BN.J)(tN.frame.values, NN)
                    }, HN);
                  null === (KN = NN.current) || void 0 === KN || KN.style.setProperty("width", 100 * VN.getBindHoldProgress(HN) + "%"), FN && ("bind" === FN.kind ? (rN.e.consumeButton(FN.button), nN(eN, FN.button)) : rN.e.consumeButton(ON), uN())
                },
                onEnd: () => {
                  tN(null)
                },
                timeoutMs: NK.x
              }
            } : null), [eN, NN, nN]);
            return TK(ON), [eN, tN]
          })(VN, HN),
          TN = NN => {
            NN && KN(null), jN(NN)
          };
        (0, pN.useEffect)((() => {
          if (!uN) return;
          const NN = window.setTimeout((() => {
            KN(null)
          }), NK.rb);
          return () => {
            window.clearTimeout(NN)
          }
        }), [uN]);
        const hN = !tN.swapSticks && 0 === Object.keys(tN.bindings).length;
        return (0, SN.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, SN.jsx)("div", {
            className: "SliderText",
            children: eN("controller:settingsRemap")
          }), (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: eN("controller:settingsRemapHint")
          }), (0, SN.jsx)(pu.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: hN,
            onClick: () => {
              TN(null), KN(null), (0, fN.D)()
            },
            children: eN("controller:settingsResetAll")
          }), nN, NK.kb.map(((NN, nN) => (0, SN.jsx)(BK.e, {
            title: eN(NN.titleKey),
            defaultOpen: 0 === nN,
            children: NN.rows.map((NN => (0, SN.jsx)(hK, {
              row: NN,
              capturing: "action" === NN.kind && NN.action === FN,
              onCapture: TN,
              holdFillRef: VN,
              onRebind: HN,
              swapped: "action" === NN.kind && (null === uN || void 0 === uN ? void 0 : uN.action) === NN.action ? uN.swapped : RK
            }, "action" === NN.kind ? NN.action : NN.labelKey)))
          }, NN.titleKey)))]
        })
      },
      YK = NN => {
        let {
          deadzone: nN,
          dotRef: eN,
          labelKey: tN
        } = NN;
        const {
          t: VN
        } = (0, ON.D)();
        return (0, SN.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, SN.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, SN.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * nN + "%",
                height: 100 * nN + "%"
              }
            }), (0, SN.jsx)("div", {
              ref: eN,
              className: "ControllerTesterDot"
            })]
          }), (0, SN.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: VN(tN)
          })]
        })
      },
      gK = (NN, nN, eN, tN) => {
        var ON;
        NN && (NN.style.left = 50 + 50 * Math.max(-1, Math.min(1, nN.x)) + "%", NN.style.top = 50 + 50 * Math.max(-1, Math.min(1, nN.y)) + "%", null === (ON = NN.parentElement) || void 0 === ON || ON.classList.toggle("Active", tN || Math.hypot(nN.x, nN.y) > eN))
      },
      JK = NN => {
        const nN = {
            deadzone: NN.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          eN = {
            deadzone: NN.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return NN.swapSticks ? {
          left: eN,
          right: nN
        } : {
          left: nN,
          right: eN
        }
      },
      iK = () => {
        const {
          t: NN
        } = (0, ON.D)(), nN = (() => {
          const [NN, nN] = (0, pN.useState)((() => uN.f.getActivePad()));
          return (0, gO.e)(uN.c, (() => {
            nN(uN.f.getActivePad())
          })), NN
        })(), eN = JK((0, dN.o)()), tN = (0, pN.useRef)(null), VN = (0, pN.useRef)(null), KN = (0, pN.useRef)([]), HN = (0, pN.useRef)(null), FN = (0, pN.useRef)(null), [LN, jN] = (NN => {
          const [nN, eN] = (0, pN.useState)(!1), tN = (0, pN.useMemo)((() => nN ? () => {
            const nN = (0, fN.h)("menuBack"),
              tN = new NK.g;
            return {
              onFrame: (eN, ON) => {
                var VN;
                const uN = tN.update({
                  pressed: eN.wasPressed(nN),
                  held: eN.isHeld(nN)
                }, eN.frame.timestampMs);
                null === (VN = NN.current) || void 0 === VN || VN.style.setProperty("width", 100 * uN + "%"), uN >= 1 && (rN.e.consumeButton(nN), ON())
              },
              onEnd: () => {
                eN(!1)
              }
            }
          } : null), [nN, NN]);
          return TK(tN), [nN, eN]
        })(VN);
        (0, pN.useEffect)((() => {
          const NN = NN => {
            for (const eN of BN.Y) {
              const nN = (0, BN.n)(eN),
                tN = KN.current[nN];
              if (!tN) continue;
              const ON = NN.values[nN];
              tN.classList.toggle("Pressed", ON >= BN.z), (0, BN.N)(nN) && tN.style.setProperty("--trigger-fill", `${Math.round(100*ON)}%`)
            }
            const nN = JK((0, dN.i)());
            gK(HN.current, NN.leftStick, nN.left.deadzone, NN.values[(0, BN.n)("LS")] >= BN.z), gK(FN.current, NN.rightStick, nN.right.deadzone, NN.values[(0, BN.n)("RS")] >= BN.z)
          };
          return nN || NN((0, BN.y)()), uN.f.onFrame(NN)
        }), [nN]), (0, pN.useEffect)((() => {
          nN || jN(!1)
        }), [nN, jN]), (0, pN.useEffect)((() => {
          var NN;
          LN && (null === (NN = tN.current) || void 0 === NN || NN.scrollIntoView({
            block: "nearest"
          }))
        }), [LN]);
        const TN = NK.fb.find((NN => NN.value === (null === nN || void 0 === nN ? void 0 : nN.family)));
        return (0, SN.jsxs)("div", {
          ref: tN,
          className: IN()("SettingBox ControllerTester", {
            Testing: LN
          }),
          children: [(0, SN.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, SN.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [nN && (0, SN.jsx)("div", {
                children: NN("controller:settingsTesterFamily", {
                  family: TN ? NN(TN.labelKey) : nN.family
                })
              }), nN && (0, SN.jsx)("div", {
                className: "ControllerTesterPadId",
                children: nN.id
              }), !nN && (0, SN.jsx)("div", {
                children: NN("controller:settingsTesterNoPad")
              })]
            }), (nN || LN) && (0, SN.jsx)(pu.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                jN(!LN)
              },
              children: NN(LN ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), nN && !LN && (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NN("controller:settingsTesterHint")
          }), LN && (0, SN.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, SN.jsx)(qu.e, {
              text: NN("controller:settingsTesterTesting", {
                button: qu.i
              }),
              glyph: (0, fN.h)("menuBack")
            }), (0, SN.jsx)("div", {
              ref: VN,
              className: "ControllerTesterExitFill"
            })]
          }), (0, SN.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, SN.jsx)(YK, {
              deadzone: eN.left.deadzone,
              dotRef: HN,
              labelKey: eN.left.labelKey
            }), (0, SN.jsx)("div", {
              className: "ControllerTesterButtons",
              children: BN.Y.map((NN => {
                const eN = (0, BN.n)(NN);
                return (0, SN.jsx)("div", {
                  ref: NN => {
                    KN.current[eN] = NN
                  },
                  className: (0, BN.N)(eN) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, SN.jsx)(GO, {
                    glyph: NN,
                    family: null === nN || void 0 === nN ? void 0 : nN.family
                  })
                }, NN)
              }))
            }), (0, SN.jsx)(YK, {
              deadzone: eN.right.deadzone,
              dotRef: FN,
              labelKey: eN.right.labelKey
            })]
          })]
        })
      },
      wK = (0, pN.memo)((function() {
        const {
          t: NN
        } = (0, ON.D)(), nN = (0, dN.o)(), [eN, tN] = (0, pN.useState)(!1);
        return (0, pN.useEffect)((() => {
          if (!eN) return;
          const NN = window.setTimeout((() => {
            tN(!1)
          }), NK.rb);
          return () => {
            window.clearTimeout(NN)
          }
        }), [eN]), (0, SN.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, SN.jsx)(nK, {
            text: NN("controller:settingsLook")
          }), (0, SN.jsx)(tK, {
            settingKey: "lookSensitivityX",
            label: NN("controller:settingsLookSensitivityX"),
            range: NK.lb,
            format: NK.P
          }), (0, SN.jsx)(tK, {
            settingKey: "lookSensitivityY",
            label: NN("controller:settingsLookSensitivityY"),
            range: NK.lb,
            format: NK.P
          }), (0, SN.jsx)(tK, {
            settingKey: "aimLookSensitivity",
            label: NN("controller:settingsAimLookSensitivity"),
            range: NK.m,
            format: NK.P
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsLookCurve"),
            hint: NN("controller:settingsLookCurveHint"),
            options: NK.$,
            value: nN.lookCurve,
            onChange: NN => {
              (0, dN.n)({
                lookCurve: NN
              })
            }
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsInvertLookX"),
            checked: nN.invertLookX,
            onClick: NN => {
              (0, dN.n)({
                invertLookX: NN
              })
            }
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsInvertLookY"),
            checked: nN.invertLookY,
            onClick: NN => {
              (0, dN.n)({
                invertLookY: NN
              })
            }
          }), (0, SN.jsx)(tK, {
            settingKey: "lookDeadzone",
            label: NN("controller:settingsLookDeadzone"),
            range: NK.H,
            format: NK.N
          }), (0, SN.jsx)(rK, {}), (0, SN.jsx)(nK, {
            text: NN("controller:settingsMovement")
          }), (0, SN.jsx)(tK, {
            settingKey: "moveDeadzone",
            label: NN("controller:settingsMoveDeadzone"),
            range: NK.H,
            format: NK.N
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsAutoSprint"),
            checked: nN.autoSprint,
            onClick: NN => {
              (0, dN.n)({
                autoSprint: NN
              })
            },
            circleInfoText: NN("controller:settingsAutoSprintInfo")
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsSneak"),
            options: NK.ob,
            value: nN.sneakMode,
            onChange: NN => {
              (0, dN.n)({
                sneakMode: NN
              })
            }
          }), (0, SN.jsx)(nK, {
            text: NN("controller:settingsButtons")
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsPromptFamily"),
            options: NK.fb,
            value: nN.promptFamily,
            onChange: NN => {
              (0, dN.n)({
                promptFamily: NN
              })
            }
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsHideButtonHints"),
            checked: nN.hideButtonHints,
            onClick: NN => {
              (0, dN.n)({
                hideButtonHints: NN
              })
            }
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsVibration"),
            checked: nN.vibration,
            onClick: NN => {
              (0, dN.n)({
                vibration: NN
              }), NN && fO("preview")
            }
          }), (0, SN.jsx)(tK, {
            settingKey: "cursorSpeed",
            label: NN("controller:settingsCursorSpeed"),
            range: NK.E,
            format: NK.P
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsCursorMagnetism"),
            checked: nN.cursorMagnetism,
            onClick: NN => {
              (0, dN.n)({
                cursorMagnetism: NN
              })
            }
          }), (0, SN.jsx)(zu.e, {
            label: NN("controller:settingsMenuBackToCategories"),
            checked: nN.menuBackToCategories,
            onClick: NN => {
              (0, dN.n)({
                menuBackToCategories: NN
              })
            }
          }), (0, SN.jsx)(XK, {
            layoutSetting: (0, SN.jsxs)(SN.Fragment, {
              children: [fN.f.map((eN => (0, SN.jsx)(zu.e, {
                label: NN(NK.X[eN]),
                checked: (0, fN.y)(eN, nN),
                onClick: NN => {
                  tN(!(0, fN.G)(eN, NN))
                }
              }, eN))), eN && (0, SN.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: NN("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, SN.jsx)(LK, {}), (0, SN.jsx)(nK, {
            text: NN("controller:settingsAlternatives")
          }), (0, SN.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NN("controller:settingsAlternativesHint")
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsMenuNavigation"),
            hint: NN("controller:settingsMenuNavigationHint"),
            options: NK.bb,
            value: nN.menuNavigation,
            onChange: NN => {
              (0, dN.n)({
                menuNavigation: NN
              })
            }
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsInventoryNavigation"),
            hint: NN("controller:settingsInventoryNavigationHint"),
            options: NK.V,
            value: nN.inventoryNavigation,
            onChange: NN => {
              (0, dN.n)({
                inventoryNavigation: NN
              })
            }
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsQuickChat"),
            hint: NN("controller:settingsQuickChatHint"),
            options: NK.hb,
            value: nN.quickChat,
            onChange: NN => {
              (0, dN.n)({
                quickChat: NN
              })
            }
          }), (0, SN.jsx)(eK, {
            label: NN("controller:settingsLeaderboardButton"),
            hint: NN("controller:settingsLeaderboardButtonHint"),
            options: NK._,
            value: nN.leaderboardButton,
            onChange: NN => {
              (0, dN.n)({
                leaderboardButton: NN
              })
            }
          }), (0, SN.jsx)(nK, {
            text: NN("controller:settingsTester")
          }), (0, SN.jsx)(iK, {})]
        })
      }));
    (0, ON.b)(tN);
    for (const cK of (0, VN.q)()) cK.connected ? uN.f.handleConnectionEvent(cK) : uN.f.handleDisconnectionEvent(cK);
    const ZK = () => null !== uN.f.getActivePad(),
      bK = () => Ke.getState(),
      GK = () => Ke.isSteppingSlots(),
      sK = (NN, nN) => {
        const eN = tO.getFocused();
        tO.isActive() && eN && NN.contains(eN) && tO.setFocus(nN, {
          scroll: !1
        })
      }
  },
  10929: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      g: () => FN
    });
    var tN = eN(1770),
      ON = eN(1763);
    const VN = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      uN = "28de",
      KN = new Set(["1205"]),
      HN = (NN, nN) => {
        const eN = (0, tN.d)(NN);
        if ((null === eN || void 0 === eN ? void 0 : eN.vendor) === uN) return KN.has(eN.product) ? "steamdeck" : "xbox";
        if (eN && VN[eN.vendor]) return VN[eN.vendor];
        if ((0, ON.e)(NN)) return "nintendo";
        const HN = `${NN} ${null!==nN&&void 0!==nN?nN:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(HN) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(HN) ? "nintendo" : /steam deck/.test(HN) ? "steamdeck" : "xbox"
      },
      FN = NN => {
        var nN;
        return (null === (nN = (0, tN.d)(NN)) || void 0 === nN ? void 0 : nN.vendor) === uN
      }
  },
  10981: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      f: () => KN
    });
    var tN = eN(10926);
    const ON = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      VN = new Set(["capture", "gameplay"]),
      uN = ["Up", "Down", "Left", "Right"],
      KN = NN => uN.includes(NN),
      HN = .25;
    const FN = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(tN.W).fill(!1), this.previousHeld = new Array(tN.W).fill(!1), this.consumedButtons = new Array(tN.W).fill(!1), this.suppressedReleases = new Array(tN.W).fill(!1), this.wakeOwned = new Array(tN.W).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, tN.y)()
      }
      register(NN) {
        return this.consumers.has(NN.name) && console.warn(`Controller consumer "${NN.name}" registered twice; the newer one replaces it.`), this.consumers.set(NN.name, NN), () => {
          var nN;
          this.consumers.get(NN.name) === NN && (this.activeName === NN.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (nN = this.peek) || void 0 === nN ? void 0 : nN.over) === NN.name && (this.peek = null), this.consumers.delete(NN.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(NN) {
        return this.held[(0, tN.n)(NN)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(tN.W).fill(!1), this.previousHeld = new Array(tN.W).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, tN.y)()
      }
      dispatch(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = NN, this.previousHeld = this.held, this.held = (0, tN.t)(NN.values, this.previousHeld);
        for (let VN = 0; VN < tN.W; VN++) this.suppressedReleases[VN] = !this.held[VN] && this.consumedButtons[VN], this.held[VN] || (this.consumedButtons[VN] = !1), this.wakeOwned[VN] && (this.held[VN] ? (this.consumedButtons[VN] = !0, this.wakeOwned[VN] = !1) : NN.values[VN] < tN.T && (this.wakeOwned[VN] = !1));
        Math.hypot(NN.leftStick.x, NN.leftStick.y) < HN && (this.leftStickConsumed = !1), Math.hypot(NN.rightStick.x, NN.rightStick.y) < HN && (this.rightStickConsumed = !1);
        const ON = this.pickActive();
        if ((null === ON || void 0 === ON ? void 0 : ON.name) !== this.activeName) {
          var uN, KN, FN, fN, rN, dN;
          const NN = this.activeName,
            nN = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            eN = null !== (uN = null === ON || void 0 === ON || null === (KN = ON.peek) || void 0 === KN ? void 0 : KN.call(ON)) && void 0 !== uN ? uN : null,
            VN = null === NN && !!eN && !(null === (FN = this.consumers.get(eN.over)) || void 0 === FN || !FN.onPeekFrame),
            HN = eN && (eN.over === NN || VN) ? eN : null,
            LN = null !== this.peek && this.peek.over === (null === ON || void 0 === ON ? void 0 : ON.name) ? this.peek : null;
          this.deactivateCurrent(null !== HN, null !== LN), this.activeName = null !== (fN = null === ON || void 0 === ON ? void 0 : ON.name) && void 0 !== fN ? fN : null, null === NN || this.handOffPending || this.consumeAllHeld();
          const BN = null === (rN = null !== HN && void 0 !== HN ? HN : LN) || void 0 === rN ? void 0 : rN.stick;
          "left" === BN && nN.left ? this.leftStickConsumed = !1 : "right" === BN && nN.right && (this.rightStickConsumed = !1), this.peek = HN, ON || null === NN ? ON && (null === (dN = this.idleResume) || void 0 === dN ? void 0 : dN.name) === ON.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: NN,
            left: nN.left && this.leftStickConsumed,
            right: nN.right && this.rightStickConsumed
          }, ON && (this.idleResume = null);
          for (let ON = 0; ON < tN.W; ON++) this.previousHeld[ON] && !this.held[ON] && (this.suppressedReleases[ON] = !0)
        }
        var LN, BN;
        (this.handOffPending = !1, ON) && (eN && !VN.has(ON.name) && this.consumeWakePress(ON), ON.onFrame(this.buildInput(NN, nN, eN)), this.peek && (null === (LN = this.consumers.get(this.peek.over)) || void 0 === LN || null === (BN = LN.onPeekFrame) || void 0 === BN || BN.call(LN, this.buildInput(NN, nN, !1, this.peek.stick))))
      }
      consumeWakePress(NN) {
        for (let ON = 0; ON < tN.W; ON++) {
          var nN, eN;
          const VN = tN.Y[ON];
          (null !== (nN = null === (eN = NN.wakePressActs) || void 0 === eN ? void 0 : eN.call(NN, VN)) && void 0 !== nN ? nN : uN.includes(VN)) || (this.held[ON] ? this.consumedButtons[ON] = !0 : this.lastFrame.values[ON] >= tN.S && (this.wakeOwned[ON] = !0))
        }
      }
      pickActive() {
        for (const NN of ON) {
          const nN = this.consumers.get(NN);
          if (nN && nN.isActive()) return nN
        }
        return null
      }
      deactivateCurrent() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eN, tN, ON, VN;
        this.activeName && (null === (eN = this.consumers.get(this.activeName)) || void 0 === eN || null === (tN = eN.onDeactivate) || void 0 === tN || tN.call(eN, NN));
        this.peek && !nN && (null === (ON = this.consumers.get(this.peek.over)) || void 0 === ON || null === (VN = ON.onDeactivate) || void 0 === VN || VN.call(ON, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let ON = 0; ON < tN.W; ON++) this.held[ON] && (this.consumedButtons[ON] = !0);
        const {
          leftStick: nN,
          rightStick: eN
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== NN && (this.leftStickConsumed || Math.hypot(nN.x, nN.y) >= HN), this.rightStickConsumed = "right" !== NN && (this.rightStickConsumed || Math.hypot(eN.x, eN.y) >= HN)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(NN) {
        const nN = (0, tN.n)(NN);
        this.held[nN] && (this.consumedButtons[nN] = !0)
      }
      buildInput(NN, nN, eN, ON) {
        const VN = this.held,
          uN = this.previousHeld,
          KN = ON ? new Array(tN.W).fill(!0) : [...this.consumedButtons],
          HN = ON ? KN : [...this.suppressedReleases],
          FN = !this.leftStickConsumed && (!ON || "left" === ON),
          fN = !this.rightStickConsumed && (!ON || "right" === ON);
        return {
          frame: NN,
          dtMs: nN,
          isHeld: NN => {
            const nN = (0, tN.n)(NN);
            return VN[nN] && !KN[nN]
          },
          wasPressed: NN => {
            const nN = (0, tN.n)(NN);
            return VN[nN] && !uN[nN] && !KN[nN]
          },
          wasReleased: NN => {
            const nN = (0, tN.n)(NN);
            return !VN[nN] && uN[nN] && !HN[nN]
          },
          value: nN => {
            const eN = (0, tN.n)(nN);
            return KN[eN] ? 0 : NN.values[eN]
          },
          leftStick: FN ? NN.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: fN ? NN.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: eN
        }
      }
    }
  },
  10956: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN.h,
      e: () => dN.l,
      i: () => GN,
      l: () => sN,
      n: () => cN,
      o: () => oN
    });
    var tN = eN(77),
      ON = eN(1109),
      VN = eN(27),
      uN = eN(1791),
      KN = eN(40),
      HN = eN(10960),
      FN = eN(10926),
      fN = eN(10953),
      rN = eN(10918),
      dN = eN(2419),
      LN = eN(10969);
    const BN = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      jN = "controllerSettings",
      TN = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      hN = ["auto", ...HN.b],
      RN = NN => nN => "number" === typeof nN && Number.isFinite(nN) ? (0, LN.A)(nN, NN) : void 0,
      XN = NN => "boolean" === typeof NN ? NN : void 0,
      YN = NN => nN => (0, ON.h)(NN, nN) ? nN : void 0,
      gN = {
        lookSensitivityX: RN(LN.lb),
        lookSensitivityY: RN(LN.lb),
        aimLookSensitivity: RN(LN.m),
        invertLookX: XN,
        invertLookY: XN,
        lookCurve: YN(FN.P),
        lookDeadzone: RN(LN.H),
        moveDeadzone: RN(LN.H),
        swapSticks: XN,
        autoSprint: XN,
        sneakMode: YN(["toggle", "hold"]),
        tapHoldTime: YN(["short", "medium", "long"]),
        attackMode: YN(["hold", "toggle"]),
        promptFamily: YN(hN),
        hideButtonHints: XN,
        vibration: XN,
        cursorSpeed: RN(LN.E),
        cursorMagnetism: XN,
        buttonRepeat: YN(FN.r),
        largePointer: XN,
        menuBackToCategories: XN,
        swapConfirmBack: XN,
        menuNavigation: YN(["hybrid", "focus", "cursor"]),
        inventoryNavigation: YN(["hybrid", "slot", "cursor"]),
        quickChat: YN(["wheel", "off"]),
        leaderboardButton: YN(["shop", "leaderboard"]),
        gyroAiming: XN,
        gyroSensitivity: RN(LN.T),
        gyroActivation: YN(["always", "aiming", "button"]),
        gyroButton: YN(FN.Y),
        emoteButton: YN(["tapHold", "wheel"])
      },
      JN = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      iN = NN => {
        const nN = {};
        if ("object" !== typeof NN || null === NN) return nN;
        for (const [eN, tN] of Object.entries(NN)) Object.prototype.hasOwnProperty.call(fN.h, eN) && (0, ON.h)(FN.Y, tN) && (nN[eN] = tN);
        return nN
      },
      wN = NN => {
        const nN = {};
        for (const eN of Object.keys(BN))("bindings" === eN ? Object.keys(NN.bindings).length > 0 : NN[eN] !== BN[eN]) && (nN[eN] = NN[eN]);
        0 !== Object.keys(nN).length ? KN.h.setItem(jN, nN) : KN.h.removeItem(jN)
      };
    let ZN = (() => {
        const NN = KN.h.getItem(jN),
          nN = (NN => {
            const nN = "object" === typeof NN && null !== NN ? NN : {},
              eN = {
                ...BN,
                bindings: iN(nN.bindings)
              };
            for (const ON of Object.keys(gN)) {
              const NN = gN[ON](nN[ON]);
              void 0 !== NN && (eN[ON] = NN)
            }
            const tN = Object.keys(nN).filter((NN => !!Object.prototype.hasOwnProperty.call(BN, NN) && ("bindings" === NN ? "object" !== typeof nN.bindings || null === nN.bindings || Object.keys(nN.bindings).length !== Object.keys(eN.bindings).length : eN[NN] !== nN[NN])));
            return tN.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${tN.join(", ")}`), eN
          })(NN);
        return null !== NN && void 0 !== NN && wN(nN), nN
      })(),
      bN = {
        ...ZN,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const NN = {},
            nN = new URLSearchParams(window.location.search);
          for (const {
              param: eN,
              key: tN
            }
            of JN) {
            const ON = gN[tN](nN.get(eN));
            void 0 !== ON && (NN[tN] = ON)
          }
          return NN
        })()
      };
    const GN = () => bN,
      sN = () => {
        var NN, nN;
        const eN = GN().promptFamily;
        return "auto" !== eN ? eN : null !== (NN = null === (nN = rN.f.getActivePad()) || void 0 === nN ? void 0 : nN.family) && void 0 !== NN ? NN : "xbox"
      },
      cN = NN => {
        const nN = bN;
        ZN = {
          ...ZN,
          ...NN
        }, wN(ZN), bN = {
          ...bN,
          ...NN
        }, (NN => {
          VN.k.dr(dN.l, bN), TN.some((nN => NN[nN] !== bN[nN])) && VN.k.dr(dN.h, bN)
        })(nN)
      },
      oN = () => {
        const [NN, nN] = (0, tN.useState)(bN);
        return (0, uN.e)(dN.l, nN), NN
      }
  },
  11432: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      ON = NN => tN.has(NN)
  },
  10918: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN.d,
      f: () => TN
    });
    var tN = eN(10926),
      ON = eN(10929);
    const VN = .1,
      uN = .3;
    class KN {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(NN, nN) {
        const eN = null === this.lastMs ? 0 : Math.min(Math.max(0, nN - this.lastMs), 100);
        this.lastMs = nN;
        const tN = Math.hypot(NN.x, NN.y);
        if (tN >= uN) return this.anchor = null, void(this.returning = !0);
        tN >= VN || (this.returning = !1);
        const ON = this.anchor;
        if (!ON || Math.hypot(NN.x - ON.x, NN.y - ON.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: NN.x,
          y: NN.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += eN, this.steadyMs < 1e3) return;
        const KN = Math.max(tN, Math.hypot(ON.x, ON.y));
        KN < VN ? this.deadzone = 0 : this.returning && (this.deadzone = KN + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(NN) {
        return Math.hypot(NN.x, NN.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : NN
      }
    }
    var HN = eN(10936),
      FN = eN(1754),
      fN = eN(1763),
      rN = eN(10944),
      dN = eN(2419);
    const LN = uN,
      BN = NN => {
        const nN = new Array(tN.W).fill(0);
        for (let eN = 0; eN < tN.W && eN < NN.buttons.length; eN++) {
          const ON = NN.buttons[eN];
          nN[eN] = ON.pressed && !(0, tN.N)(eN) ? Math.max(ON.value, tN.z) : ON.value
        }
        return nN
      },
      jN = (NN, nN) => {
        var eN, tN;
        return {
          x: null !== (eN = NN.axes[nN]) && void 0 !== eN ? eN : 0,
          y: null !== (tN = NN.axes[nN + 1]) && void 0 !== tN ? tN : 0
        }
      };
    const TN = new class {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HN.b;
        this.readGamepads = NN, this.requireTrustedPads = nN, this.nativeReader = eN, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = NN => {
          NN.isTrusted && this.trustedIndices.add(NN.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = NN => {
          this.trustedIndices.delete(NN.gamepad.index)
        }, this.kr = NN => {
          if (this.rafId = 0, !this.running) return;
          const nN = 0 === this.lastTimestampMs ? 16 : Math.min(100, NN - this.lastTimestampMs);
          this.lastTimestampMs = NN;
          try {
            this.poll(NN, nN)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kr))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(NN) {
        return this.frameListeners.add(NN), () => {
          this.frameListeners.delete(NN)
        }
      }
      onActivePadChanged(NN) {
        return this.connectionListeners.add(NN), () => {
          this.connectionListeners.delete(NN)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(NN) {
        return this.connectedListeners.add(NN), () => {
          this.connectedListeners.delete(NN)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const NN = this.readPads()[this.activeInfo.index],
          nN = NN ? this.readPad(NN) : null;
        return nN && nN.id === this.activeInfo.id ? NN : null
      }
      poll(NN, nN) {
        var eN, ON;
        const VN = this.readPads();
        let uN = null,
          HN = !1;
        const FN = [],
          fN = Math.max(VN.length, this.slots.length);
        for (let XN = 0; XN < fN; XN++) {
          var rN;
          const nN = XN < VN.length ? VN[XN] : null,
            eN = nN ? this.readPad(nN) : null;
          if (!eN || !eN.connected || !this.isUsable(eN)) {
            this.slots[XN] = null;
            continue
          }
          let ON = this.slots[XN];
          ON && ON.id === eN.id || (ON = {
            id: eN.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new KN,
            rightRest: new KN
          }, this.slots[XN] = ON);
          const fN = jN(eN, 0),
            dN = jN(eN, 2);
          !ON.leftSettled && Math.hypot(fN.x, fN.y) < LN && (ON.leftSettled = !0), !ON.rightSettled && Math.hypot(dN.x, dN.y) < LN && (ON.rightSettled = !0), ON.leftRest.observe(fN, NN), ON.rightRest.observe(dN, NN);
          const TN = BN(eN),
            hN = (0, tN.t)(TN, ON.held),
            RN = ON.held,
            YN = hN.map(((NN, nN) => NN && !RN[nN]));
          ON.held = hN;
          const gN = {
            pad: eN,
            slot: ON,
            values: TN
          };
          XN === (null === (rN = this.activeInfo) || void 0 === rN ? void 0 : rN.index) && eN.id === this.activeInfo.id ? (uN = gN, HN = YN.includes(!0)) : YN.includes(!0) && FN.push({
            polled: gN,
            rose: YN
          })
        }
        const dN = this.slots.some((NN => null !== NN));
        if (dN !== this.anyPadConnected) {
          this.anyPadConnected = dN;
          for (const NN of this.connectedListeners) NN()
        }
        const TN = null !== (eN = null === (ON = uN) || void 0 === ON ? void 0 : ON.slot.held) && void 0 !== eN ? eN : [],
          hN = HN ? void 0 : FN.find((NN => {
            let {
              rose: nN
            } = NN;
            return nN.some(((NN, nN) => NN && !TN[nN]))
          }));
        if (hN ? (uN = hN.polled, this.setActive(hN.polled.pad)) : this.activeInfo && !uN && this.setActive(null), !uN || !this.activeInfo) return;
        const RN = ((NN, nN) => {
          let {
            pad: eN,
            slot: ON,
            values: VN
          } = NN;
          const uN = (0, tN.y)(nN);
          return uN.values = VN, ON.leftSettled && (uN.leftStick = ON.leftRest.apply(jN(eN, 0))), ON.rightSettled && (uN.rightStick = ON.rightRest.apply(jN(eN, 2))), uN
        })(uN, NN);
        for (const tN of this.frameListeners) tN(RN, nN, this.activeInfo)
      }
      readPad(NN) {
        const nN = this.readSnapshot(NN);
        return nN && (0, fN.g)(nN) ? (0, rN.c)(nN) : nN
      }
      readSnapshot(NN) {
        if (this.nativeReader) try {
          return this.nativeReader(NN)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, HN.h)(NN)
      }
      isUsable(NN) {
        return !(0, FN.g)(NN.id) && ("standard" !== NN.mapping ? (this.warnedNonStandardIds.has(NN.id) || (this.warnedNonStandardIds.add(NN.id), console.warn(`Controller "${NN.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(NN.index))
      }
      setActive(NN) {
        this.activeInfo = NN ? {
          index: NN.index,
          id: NN.id,
          family: (0, ON.c)(NN.id, NN.vendorName)
        } : null;
        for (const nN of this.connectionListeners) nN(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (NN) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", NN)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kr))
      }
    }(HN.f, !0);
    TN.listenForConnections()
  },
  11442: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  11560: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      f: () => KN
    });
    var tN = eN(27),
      ON = eN(11553);
    let VN = !1;
    const uN = () => VN,
      KN = NN => {
        NN !== VN && (VN = NN, tN.k.dr(ON.p, VN))
      }
  },
  11558: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      e: () => HN
    });
    var tN = eN(27),
      ON = eN(11553);
    let VN = null,
      uN = 0;
    const KN = () => VN,
      HN = NN => {
        null === NN && null === VN || (VN = null === NN ? null : {
          id: ++uN,
          holdMs: NN
        }, tN.k.dr(ON.r, VN))
      }
  },
  11563: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      g: () => KN
    });
    var tN = eN(27),
      ON = eN(11553);
    let VN = !1;
    const uN = () => VN,
      KN = NN => {
        NN !== VN && (VN = NN, tN.k.dr(ON.s, VN))
      }
  },
  11655: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => KN
    });
    var tN = eN(27),
      ON = eN(11553);
    let VN = !1;
    const uN = () => VN,
      KN = NN => {
        NN !== VN && (VN = NN, tN.k.dr(ON.v, VN))
      }
  },
  11498: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor() {
        this.downAtMs = null
      }
      update(NN, nN, eN, tN) {
        if (NN) return this.downAtMs = eN, null;
        if (null === this.downAtMs) return null;
        const ON = eN - this.downAtMs >= tN;
        return nN ? ON ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, ON ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11002: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      g: () => dN,
      j: () => KN,
      k: () => XN,
      m: () => RN
    });
    var tN = eN(40),
      ON = eN(10960),
      VN = eN(10926);
    const uN = (() => {
        try {
          return eN(11010)
        } catch {
          return null
        }
      })(),
      KN = [...VN.Y, "LeftStick", "RightStick"],
      HN = new Map,
      FN = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      fN = (new Set(Object.values(FN)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      rN = (NN, nN) => {
        var eN, tN;
        return null !== (eN = null === (tN = fN[FN[NN]]) || void 0 === tN ? void 0 : tN[nN]) && void 0 !== eN ? eN : 1
      },
      dN = (NN, nN) => {
        const eN = `./${FN[NN]}/${nN}.svg`;
        let tN = HN.get(eN);
        return void 0 === tN && (tN = uN ? uN(eN) : "", HN.set(eN, tN)), tN
      },
      LN = new Set,
      BN = [],
      jN = NN => {
        if (!LN.has(NN)) {
          LN.add(NN);
          for (const nN of KN) {
            const eN = dN(NN, nN);
            if (eN) {
              const NN = new Image;
              NN.crossOrigin = "anonymous", NN.src = eN, BN.push(NN)
            }
          }
        }
      },
      TN = "controllerGlyphFamily";
    let hN = null;
    const RN = NN => {
        NN !== hN && (hN = NN, tN.h.setItem(TN, NN), jN(NN))
      },
      XN = () => {
        const NN = tN.h.getItem(TN);
        (0, ON.e)(NN) && NN !== hN && (hN = NN, jN(NN))
      }
  },
  11674: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => IN,
      e: () => SN
    });
    var tN = eN(77),
      ON = eN(27),
      VN = eN(1791),
      uN = eN(10950),
      KN = eN(10918),
      HN = eN(10981),
      FN = eN(10956);
    const fN = {
        x: 0,
        y: 0,
        z: 0
      },
      rN = Math.PI / 180,
      dN = NN => Math.hypot(NN.x, NN.y, NN.z),
      LN = (NN, nN) => ({
        x: NN.x * nN,
        y: NN.y * nN,
        z: NN.z * nN
      }),
      BN = (NN, nN) => ({
        x: NN.x + nN.x,
        y: NN.y + nN.y,
        z: NN.z + nN.z
      }),
      jN = (NN, nN) => ({
        x: NN.x - nN.x,
        y: NN.y - nN.y,
        z: NN.z - nN.z
      }),
      TN = NN => {
        const nN = dN(NN);
        return 0 === nN ? fN : LN(NN, 1 / nN)
      },
      hN = NN => ({
        min: {
          ...NN
        },
        max: {
          ...NN
        }
      }),
      RN = (NN, nN) => ({
        min: {
          x: Math.min(NN.min.x, nN.x),
          y: Math.min(NN.min.y, nN.y),
          z: Math.min(NN.min.z, nN.z)
        },
        max: {
          x: Math.max(NN.max.x, nN.x),
          y: Math.max(NN.max.y, nN.y),
          z: Math.max(NN.max.z, nN.z)
        }
      }),
      XN = (NN, nN) => NN.max.x - NN.min.x <= nN && NN.max.y - NN.min.y <= nN && NN.max.z - NN.min.z <= nN;
    class YN {
      constructor() {
        this.bias = fN, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = fN, this.windowSec = 0
      }
      update(NN) {
        const nN = this.gyroRange ? RN(this.gyroRange, NN.gyro) : hN(NN.gyro),
          eN = NN.accel ? this.accelRange ? RN(this.accelRange, NN.accel) : hN(NN.accel) : null;
        if (!XN(nN, 1) || eN && !XN(eN, .01)) return void this.restartWindow(NN);
        if (this.gyroRange = nN, this.accelRange = eN, this.sum = BN(this.sum, LN(NN.gyro, NN.dtSec)), this.windowSec += NN.dtSec, this.windowSec < 1) return;
        const tN = LN(this.sum, 1 / this.windowSec);
        if (dN(tN) > 5) return;
        const ON = jN(tN, this.bias);
        let VN = 0;
        !this.calibrated || this.windowSec >= 3 ? VN = 1 : dN(ON) <= 1 && (VN = Math.min(1, NN.dtSec / 1)), this.bias = BN(this.bias, LN(ON, VN)), this.calibrated = this.calibrated || VN > 0
      }
      correct(NN) {
        return jN(NN, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = fN, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = fN, this.windowSec = 0
      }
      restartWindow(NN) {
        this.gyroRange = hN(NN.gyro), this.accelRange = NN.accel ? hN(NN.accel) : null, this.sum = fN, this.windowSec = 0
      }
    }
    class gN {
      constructor() {
        this.down = null
      }
      update(NN, nN, eN) {
        const tN = TN(LN(nN, -1));
        if (!this.down) return this.down = tN, tN;
        const ON = LN(NN, rN * eN),
          VN = this.down,
          uN = {
            x: VN.x - (ON.y * VN.z - ON.z * VN.y),
            y: VN.y - (ON.z * VN.x - ON.x * VN.z),
            z: VN.z - (ON.x * VN.y - ON.y * VN.x)
          },
          KN = 0 === dN(tN) ? 0 : Math.min(1, eN / .25);
        var HN, FN;
        return this.down = TN((FN = KN, BN(HN = uN, LN(jN(tN, HN), FN)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class JN {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(NN, nN, eN) {
        const tN = Math.hypot(NN, nN),
          ON = Math.max(0, Math.min(1, (tN - 2) / 2)),
          VN = {
            yaw: NN * (1 - ON),
            pitch: nN * (1 - ON),
            dtSec: eN
          };
        for (this.entries.push(VN), this.windowSec += eN; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let uN = 0,
          KN = 0;
        for (const FN of this.entries) uN += FN.yaw * FN.dtSec, KN += FN.pitch * FN.dtSec;
        const HN = this.windowSec > 0 ? {
          yaw: uN / this.windowSec,
          pitch: KN / this.windowSec
        } : {
          yaw: VN.yaw,
          pitch: VN.pitch
        };
        return {
          yaw: NN * ON + HN.yaw,
          pitch: nN * ON + HN.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class iN {
      constructor() {
        this.calibrator = new YN, this.gravity = new gN, this.smoother = new JN
      }
      process(NN, nN, eN) {
        const tN = Math.max(0, Math.min(.05, nN));
        this.calibrator.update({
          ...NN,
          dtSec: tN
        });
        const ON = this.calibrator.correct(NN.gyro);
        let VN = ON.y;
        "player" === eN && NN.accel && (VN = ((NN, nN) => {
          const eN = NN.y * nN.y + NN.z * nN.z;
          return -Math.sign(eN) * Math.min(1.41 * Math.abs(eN), Math.hypot(NN.y, NN.z))
        })(ON, this.gravity.update(ON, NN.accel, tN)));
        const uN = this.smoother.apply(VN, ON.x, tN),
          KN = ((NN, nN) => {
            const eN = Math.hypot(NN, nN);
            if (eN >= 1) return {
              yaw: NN,
              pitch: nN
            };
            const tN = eN / 1;
            return {
              yaw: NN * tN,
              pitch: nN * tN
            }
          })(uN.yaw, uN.pitch);
        return {
          yawDeg: KN.yaw * tN,
          pitchDeg: KN.pitch * tN
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const wN = (NN, nN) => {
      var eN, tN, ON;
      const VN = nN * rN,
        uN = null !== (eN = NN.beta) && void 0 !== eN ? eN : 0,
        KN = null !== (tN = NN.gamma) && void 0 !== tN ? tN : 0;
      return {
        x: uN * Math.cos(VN) - KN * Math.sin(VN),
        y: uN * Math.sin(VN) + KN * Math.cos(VN),
        z: null !== (ON = NN.alpha) && void 0 !== ON ? ON : 0
      }
    };
    var ZN = eN(11679);
    class bN {
      constructor(NN, nN, eN) {
        this.hid = NN, this.sink = nN, this.onControllersChanged = eN, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = NN => {
          this.openController(NN.device).catch((NN => {
            console.warn("Could not open motion controller", NN)
          }))
        }, this.onDisconnect = NN => {
          this.opening.has(NN.device) && this.disconnectedWhileOpening.add(NN.device);
          const nN = this.controllers.get(NN.device);
          nN && (this.forget(nN), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const NN = await this.hid.getDevices();
        for (const nN of NN) await this.openController(nN).catch((NN => {
          console.warn("Could not open motion controller", NN)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const NN of [...this.controllers.values()]) this.forget(NN);
        this.onControllersChanged()
      }
      async request() {
        const NN = await this.hid.requestDevice({
          filters: ZN.g
        });
        let nN = 0;
        for (const eN of NN) await this.openController(eN).catch((NN => {
          console.warn("Could not open motion controller", NN), nN++
        }));
        return nN
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((NN => null !== (0, ZN.e)(NN.vendorId, NN.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((NN => NN.kind))
      }
      forget(NN) {
        NN.device.removeEventListener("inputreport", NN.onReport), this.controllers.get(NN.device) === NN && this.controllers.delete(NN.device)
      }
      async openController(NN) {
        const nN = (0, ZN.e)(NN.vendorId, NN.productId);
        if (!nN || !this.running || this.controllers.has(NN) || this.opening.has(NN)) return;
        this.opening.add(NN);
        let eN = !1;
        try {
          NN.opened || await NN.open()
        } finally {
          this.opening.delete(NN), eN = this.disconnectedWhileOpening.delete(NN)
        }
        if (eN) return void NN.close().catch((NN => {
          console.debug("Could not close an unplugged motion controller", NN)
        }));
        if (!this.running) return;
        const tN = {
          device: NN,
          kind: nN,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: NN => {
            this.onReport(tN, NN)
          }
        };
        this.controllers.set(NN, tN), NN.addEventListener("inputreport", tN.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(tN)
        } catch (ON) {
          console.warn(`Could not turn on motion for ${nN}`, ON), this.controllers.get(NN) === tN && (this.forget(tN), this.onControllersChanged())
        }
      }
      async enableMotion(NN) {
        let {
          device: nN,
          kind: eN
        } = NN;
        if ((0, ZN.f)(eN))
          for (const tN of ZN.t[eN]) await nN.receiveFeatureReport(tN).catch((NN => {
            console.debug(`Motion controller feature report ${tN} unavailable`, NN)
          }));
        else
          for (let tN = 0; tN < 2; tN++)
            for (const {
                subcommand: NN,
                args: eN
              }
              of ZN.w) await nN.sendReport(ZN.x, (0, ZN.c)(this.switchPacketCounter++, NN, eN)), await new Promise((NN => {
              setTimeout(NN, 60)
            }))
      }
      onReport(NN, nN) {
        const eN = (0, ZN.m)(NN.kind, nN.reportId, nN.data, NN.device.productId);
        if (!eN) return;
        const tN = null === NN.lastEventMs ? 0 : (nN.timeStamp - NN.lastEventMs) / 1e3;
        NN.lastEventMs = nN.timeStamp;
        let ON = eN.dtSec;
        if (null !== ON && tN > 0 && (ON = Math.max(.001, Math.min(.017, tN / eN.readings.length))), null === ON && null !== eN.sensorClock && (0, ZN.f)(NN.kind)) {
          const nN = (0, ZN.p)(NN.kind, NN.lastClock, eN.sensorClock);
          NN.lastClock = eN.sensorClock, ON = 0 === nN ? null : nN
        }
        if (NN.lastReadingMs = nN.timeStamp, this.isPreferred(NN, nN.timeStamp))
          for (const uN of eN.readings) {
            var VN;
            this.sink(uN, null !== (VN = ON) && void 0 !== VN ? VN : tN, `hid${NN.openedOrder}`)
          }
      }
      isPreferred(NN, nN) {
        const eN = NN => 1e6 * ZN.j[NN.kind] + NN.openedOrder;
        for (const tN of this.controllers.values())
          if (tN !== NN && nN - tN.lastReadingMs < 500 && eN(tN) < eN(NN)) return !1;
        return !0
      }
    }
    var GN = eN(125);
    const sN = () => DeviceMotionEvent,
      cN = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, GN.isMobile)(),
      oN = () => {
        var NN;
        const nN = null === (NN = window.screen.orientation) || void 0 === NN ? void 0 : NN.angle;
        return "number" === typeof nN ? nN : "number" === typeof window.orientation ? window.orientation : 0
      };
    class yN {
      constructor(NN, nN) {
        this.sink = NN, this.onStateChanged = nN, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((NN => {
            console.warn("Could not enable the motion sensor", NN)
          }))
        }, this.onMotion = NN => {
          const nN = NN.rotationRate;
          if (!nN || null === nN.alpha && null === nN.beta && null === nN.gamma) return;
          const eN = null === this.lastEventMs ? 0 : (NN.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = NN.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: wN(nN, oN()),
            accel: null
          }, eN, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof sN().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const NN = sN().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof NN) return void this.listen();
        let nN;
        this.disarmGestureRequest();
        try {
          nN = await NN.call(DeviceMotionEvent)
        } catch (eN) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), eN
        }
        this.wanted && ("granted" === nN ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(NN) {
        this.state !== NN && (this.state = NN, this.onStateChanged())
      }
    }
    const CN = "controllerGyroStatusChanged",
      MN = {
        vx: 0,
        Ix: 0
      },
      DN = NN => {
        var nN, eN;
        return "undefined" === typeof document || (null === (nN = null === (eN = document.featurePolicy) || void 0 === eN ? void 0 : eN.allowsFeature(NN)) || void 0 === nN || nN)
      };
    class pN {
      constructor() {
        this.processor = new iN, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = NN => {
          const nN = NN.gyroAiming && KN.f.hasConnectedPad();
          var eN, tN;
          nN !== this.phoneRunning && (this.phoneRunning = nN, nN ? null === (eN = this.phone) || void 0 === eN || eN.start() : null === (tN = this.phone) || void 0 === tN || tN.stop());
          if (NN.gyroAiming !== this.running) {
            var ON, VN;
            if (this.running = NN.gyroAiming, this.running) null === (ON = this.hid) || void 0 === ON || ON.start().catch((NN => {
              console.warn("Could not open motion controllers", NN)
            }));
            else null === (VN = this.hid) || void 0 === VN || VN.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          ON.k.dr(CN, this.getStatus())
        };
        const NN = (() => {
            var NN;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (NN = navigator.hid) && void 0 !== NN ? NN : null
          })(),
          nN = DN("hid");
        this.hidBlocked = null !== NN && !nN, this.hid = NN && nN ? new bN(NN, ((NN, nN, eN) => {
          this.lastHidReadingMs = performance.now(), this.feed(NN, nN, "player", eN)
        }), this.publishStatus) : null;
        const eN = DN("accelerometer") && DN("gyroscope");
        this.phoneBlocked = cN() && !eN, this.phone = cN() && eN ? new yN(((NN, nN, eN) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(NN, nN, "local", eN)
        }), this.publishStatus) : null, ON.k.subscribe(FN.e, this.syncWithSettings), KN.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, FN.i)()), this.publishStatus()
        })), this.syncWithSettings((0, FN.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var NN, nN, eN, tN;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (NN = null === (nN = this.hid) || void 0 === nN ? void 0 : nN.getConnectedKinds()) && void 0 !== NN ? NN : [],
          phoneMotion: null !== (eN = null === (tN = this.phone) || void 0 === tN ? void 0 : tN.getState()) && void 0 !== eN ? eN : "off",
          padConnected: KN.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var NN;
        await (null === (NN = this.phone) || void 0 === NN ? void 0 : NN.requestPermission())
      }
      drainLookDelta() {
        const NN = performance.now();
        NN - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = NN;
        const nN = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const eN = (0, FN.i)();
        return eN.gyroAiming && (NN => {
          let {
            activation: nN,
            isHeld: eN,
            useButton: tN,
            gyroButton: ON
          } = NN;
          return "always" === nN || eN("aiming" === nN ? tN : ON)
        })({
          activation: eN.gyroActivation,
          isHeld: NN => HN.e.isButtonHeld(NN),
          useButton: (0, uN.h)("use"),
          gyroButton: eN.gyroButton
        }) ? ((NN, nN) => ({
          vx: -NN.yawDeg * nN * rN,
          Ix: -NN.pitchDeg * nN * rN
        }))(nN, eN.gyroSensitivity) : MN
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(NN, nN) {
        this.feed(NN, nN, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(NN, nN, eN, tN) {
        this.source !== tN && (this.processor.reset(), this.source = tN);
        const ON = this.processor.process(NN, nN, eN);
        this.pendingYawDeg += ON.yawDeg, this.pendingPitchDeg += ON.pitchDeg
      }
    }
    let vN = null;
    const IN = () => (vN || (vN = new pN), vN),
      SN = () => {
        const [NN, nN] = (0, tN.useState)((() => IN().getStatus()));
        return (0, VN.e)(CN, nN), (0, tN.useEffect)((() => {
          nN(IN().getStatus())
        }), []), NN
      }
  },
  11679: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => gN,
      e: () => HN,
      f: () => tN,
      g: () => KN,
      h: () => FN,
      j: () => fN,
      m: () => RN,
      p: () => TN,
      t: () => iN,
      w: () => JN,
      x: () => XN
    });
    const tN = NN => "dualShock4" === NN || "dualSense" === NN,
      ON = 1356,
      VN = 1406,
      uN = [{
        vendorId: ON,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: ON,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: ON,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: ON,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: ON,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: VN,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: VN,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: VN,
        productId: 8199,
        kind: "joyConRight"
      }],
      KN = uN.map((NN => {
        let {
          vendorId: nN,
          productId: eN
        } = NN;
        return {
          vendorId: nN,
          productId: eN
        }
      })),
      HN = (NN, nN) => {
        var eN, tN;
        return null !== (eN = null === (tN = uN.find((eN => eN.vendorId === NN && eN.productId === nN))) || void 0 === tN ? void 0 : tN.kind) && void 0 !== eN ? eN : null
      },
      FN = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      fN = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      rN = 2e3 / 32767,
      dN = 1 / 8192,
      LN = 936 / 13371,
      BN = (NN, nN, eN) => ({
        x: NN.getInt16(nN, !0) * eN,
        y: NN.getInt16(nN + 2, !0) * eN,
        z: NN.getInt16(nN + 4, !0) * eN
      }),
      jN = NN => 0 === NN.x && 0 === NN.y && 0 === NN.z,
      TN = (NN, nN, eN) => null === nN ? null : "dualShock4" === NN ? 16 * (eN - nN & 65535) / 3 / 1e6 : (eN - nN >>> 0) / 3 / 1e6,
      hN = (NN, nN) => "joyConRight" === nN ? {
        x: NN.y,
        y: -NN.z,
        z: -NN.x
      } : {
        x: -NN.y,
        y: NN.z,
        z: -NN.x
      },
      RN = (NN, nN, eN, ON) => tN(NN) ? ((NN, nN, eN, tN) => {
        const ON = ((NN, nN, eN) => "dualShock4" === NN ? 1 === nN && eN >= 63 ? 0 : 17 === nN && eN >= 65 ? 2 : null : 1 === nN && eN >= 62 ? 0 : 49 === nN && eN >= 63 ? 1 : null)(NN, nN, eN.byteLength);
        if (null === ON) return null;
        if (2976 === tN && 1 === nN && 0 !== (4 & eN.getUint8(30))) return null;
        const VN = ON + ("dualShock4" === NN ? 12 : 15),
          uN = BN(eN, VN, rN),
          KN = BN(eN, VN + 6, dN);
        return jN(uN) && jN(KN) ? null : {
          readings: [{
            gyro: uN,
            accel: KN
          }],
          dtSec: null,
          sensorClock: "dualShock4" === NN ? eN.getUint16(ON + 9, !0) : eN.getUint32(ON + 27, !0)
        }
      })(NN, nN, eN, ON) : ((NN, nN, eN) => {
        if (48 !== nN && 49 !== nN || eN.byteLength < 48) return null;
        const tN = [];
        for (let ON = 0; ON < 3; ON++) {
          const nN = BN(eN, 12 + 12 * ON, 244e-6),
            VN = BN(eN, 18 + 12 * ON, LN);
          if (jN(VN) && jN(nN)) return null;
          tN.push({
            gyro: hN(VN, NN),
            accel: hN(nN, NN)
          })
        }
        return {
          readings: tN,
          dtSec: .005,
          sensorClock: null
        }
      })(NN, nN, eN),
      XN = 1,
      YN = [0, 1, 64, 64, 0, 1, 64, 64],
      gN = (NN, nN, eN) => new Uint8Array([15 & NN, ...YN, nN, ...eN]),
      JN = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      iN = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10984: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => pN,
      h: () => lN,
      l: () => JN,
      m: () => LN.g,
      q: () => SN,
      s: () => IN,
      w: () => iN,
      x: () => kN,
      y: () => LN.p,
      C: () => LN.x,
      G: () => xN,
      K: () => LN.D,
      M: () => yN
    });
    var tN = eN(77),
      ON = eN(21),
      VN = eN(27),
      uN = eN(1791),
      KN = eN(1531),
      HN = eN(10956),
      FN = eN(10993),
      fN = eN(10929),
      rN = eN(10918),
      dN = eN(11002),
      LN = eN(1729),
      BN = eN(10926),
      jN = eN(11432),
      TN = eN(6282),
      hN = eN(787);
    class RN {
      constructor(NN) {
        this.deps = NN, this.pads = new Map
      }
      observe(NN, nN, eN) {
        if (!this.deps.touchOnly) return;
        const tN = this.pads.get(nN.id);
        "proven" !== tN && eN ? (this.pads.set(nN.id, "proven"), void 0 !== tN && this.deps.onReleased(nN, NN, NN.timestampMs - tN)) : void 0 === tN && (this.pads.set(nN.id, NN.timestampMs), this.deps.onHeld(nN, NN)), this.deps.setMayHide("proven" === this.pads.get(nN.id))
      }
    }
    const XN = NN => NN.values.flatMap(((NN, nN) => NN >= BN.S ? [String(nN)] : [])).join(",") || "none",
      YN = (NN, nN, tN, ON, VN) => {
        const uN = (0, LN.c)(),
          KN = document.visibilityState,
          HN = document.hasFocus(),
          FN = "held" === NN ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => eN(5428))), Promise.resolve().then((() => eN(1546))), Promise.resolve().then((() => eN(817)))]).then((eN => {
          let [{
            logControllerHudHoldToGtag: fN
          }, {
            logClientLineFromEveryPage: rN
          }, {
            siteUsed: dN
          }] = eN;
          fN(NN, nN.family, null === VN ? void 0 : Math.round(VN / 1e3)), rN(FN, gN(nN, tN, ON, VN, uN, KN, HN, dN))
        }), (() => {}))
      },
      gN = (NN, nN, eN, tN, ON, VN, uN, KN) => {
        var HN;
        const FN = {
          pad_id: NN.id.slice(0, 120),
          pad_family: NN.family,
          pad_mapping: null !== (HN = null === eN || void 0 === eN ? void 0 : eN.mapping) && void 0 !== HN ? HN : "unread",
          pad_axes: eN ? String(eN.axes.length) : "unread",
          pad_buttons: eN ? String(eN.buttons.length) : "unread",
          pressed: XN(nN),
          ms_since_touch: null === ON ? "none" : String(Math.round(nN.timestampMs - ON)),
          visibility: VN,
          focused: String(uN),
          site: KN
        };
        return null !== tN && (FN.held_ms = String(Math.round(tN))), FN
      };
    const JN = NN => !NN.repeat && !(0, jN.c)(NN.key),
      iN = "PadHidesCursor";
    let wN = !1;
    const ZN = NN => {
        NN !== wN && (wN = NN, document.documentElement.classList.toggle(iN, NN))
      },
      bN = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(NN) {
          let nN = !1,
            eN = !1;
          NN.values.forEach(((NN, tN) => {
            const ON = NN >= (this.buttonsDown[tN] ? BN.T : BN.S);
            ON && !this.buttonsDown[tN] && (nN = !0, eN = !0), this.buttonsDown[tN] = ON
          }));
          return [NN.leftStick, NN.rightStick].forEach(((NN, tN) => {
            const ON = this.stickAnchors[tN];
            Math.hypot(NN.x, NN.y) < (ON ? BN.T : .3) ? this.stickAnchors[tN] = null : (!ON || Math.hypot(NN.x - ON.x, NN.y - ON.y) >= .3) && (this.stickAnchors[tN] = {
              x: NN.x,
              y: NN.y
            }, nN = !0, eN ||= !ON)
          })), nN && (this.lastActivityMs = NN.timestampMs), this.onlyMovedOn = nN && !eN, nN
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(NN) {
          return !(NN - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((NN => NN)) || this.stickAnchors.some((NN => null !== NN)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((NN => null !== NN))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      GN = (sN = () => rN.f.getActiveGamepad(), new RN({
        touchOnly: "touchOnly" === (0, hN.b)(),
        setMayHide: LN.t,
        onHeld: (NN, nN) => {
          YN("held", NN, nN, sN(), null)
        },
        onReleased: (NN, nN, eN) => {
          YN("released", NN, nN, sN(), eN)
        }
      }));
    var sN;
    let cN = null,
      oN = !1;
    const yN = () => oN;
    let CN = null,
      MN = !1,
      DN = null;
    const pN = () => DN;
    let vN = !1;
    const IN = (NN, nN) => {
        if (!bN.observe(NN)) return !1;
        if (GN.observe(NN, nN, bN.isStickOffRest()), vN && bN.wasOnlyMoveOn() && !(0, LN.g)()) return !1;
        vN = !1, oN = !1;
        const eN = !(0, LN.g)();
        return eN && (cN = NN, DN = !wN && MN && CN ? {
          ...CN
        } : null), MN = !1, (0, LN.p)("gamepad"), ZN(!0), (0, dN.m)((0, HN.l)()), eN
      },
      SN = NN => !(0, LN.g)() || NN === cN,
      kN = () => {
        bN.reset()
      },
      UN = () => {
        const NN = ON.d.get("activeInputDevice"),
          nN = "gamepad" === NN ? rN.f.getActivePad() : null;
        return {
          device: NN,
          inGame: (0, KN.A)(),
          padMovesMouse: null !== nN && (0, fN.g)(nN.id)
        }
      },
      QN = NN => {
        document.pointerLockElement ? CN = null : (CN ??= {
          x: 0,
          y: 0
        }, CN.x = NN.clientX, CN.y = NN.clientY)
      },
      lN = () => {
        const NN = new TN.e,
          nN = nN => {
            NN.reset(), vN = !1, (0, LN.p)(nN)
          },
          eN = NN => {
            if (NN.isTrusted) {
              if (NN instanceof KeyboardEvent) {
                if ((0, LN.n)(NN), !JN(NN)) return;
                oN = !0
              }
              if (NN instanceof PointerEvent && "touch" === NN.pointerType) return CN = null, void nN("touch");
              NN instanceof PointerEvent && (QN(NN), MN = !0), ("pointerdown" !== NN.type || (NN => {
                let {
                  device: nN,
                  inGame: eN,
                  padMovesMouse: tN
                } = NN;
                return !("gamepad" === nN && tN && eN)
              })(UN())) && nN("keyboardMouse")
            }
          },
          tN = NN => {
            NN.isTrusted && (CN = null, nN("touch"))
          },
          uN = NN => {
            NN.isTrusted && "touch" !== NN.pointerType && !NN.relatedTarget && (CN = null)
          },
          KN = eN => {
            if (!eN.isTrusted || "touch" === eN.pointerType) return;
            QN(eN);
            const tN = eN.movementX || 0,
              VN = eN.movementY || 0;
            if (0 === tN && 0 === VN) return;
            if (MN = !0, ZN(!1), "keyboardMouse" === ON.d.get("activeInputDevice")) return;
            const uN = bN.isHolding(eN.timeStamp),
              KN = UN(),
              HN = (NN => {
                let {
                  device: nN,
                  inGame: eN,
                  padMovesMouse: tN,
                  padHolding: ON
                } = NN;
                return ("gamepad" !== nN || !tN) && "keyboardMouse" !== nN && (eN || !ON)
              })({
                ...KN,
                inGame: KN.inGame && (0, FN.g)(),
                padHolding: uN
              });
            HN && NN.add(tN, VN, eN.timeStamp) && (nN("keyboardMouse"), vN = bN.isStickOffRest())
          },
          HN = NN => {
            ZN("gamepad" === NN)
          },
          fN = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", eN, fN), window.addEventListener("pointerdown", eN, fN), window.addEventListener("wheel", eN, fN), window.addEventListener("touchstart", tN, fN), window.addEventListener("pointermove", KN, fN), window.addEventListener("pointerout", uN, fN);
        const rN = VN.k.subscribe("appManagerUpdated|activeInputDevice", HN);
        return HN(ON.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", eN, fN), window.removeEventListener("pointerdown", eN, fN), window.removeEventListener("wheel", eN, fN), window.removeEventListener("touchstart", tN, fN), window.removeEventListener("pointermove", KN, fN), window.removeEventListener("pointerout", uN, fN), CN = null, VN.k.unsubscribe(rN), ZN(!1)
        }
      },
      xN = () => {
        const [NN, nN] = (0, tN.useState)(HN.l);
        return (0, uN.e)(HN.d, (() => {
          nN((0, HN.l)())
        })), (0, uN.e)(rN.c, (() => {
          nN((0, HN.l)())
        })), NN
      }
  },
  10960: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      e: () => ON
    });
    const tN = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      ON = NN => tN.includes(NN)
  },
  10993: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN,
      g: () => fN,
      h: () => HN,
      j: () => KN
    });
    var tN = eN(21),
      ON = eN(2004),
      VN = eN(2161);
    const uN = new Map,
      KN = (NN, nN) => (uN.has(NN) && console.warn(`Gameplay blocker "${NN}" registered twice; the newer one replaces it.`), uN.set(NN, nN), () => {
        uN.get(NN) === nN && uN.delete(NN)
      }),
      HN = () => (0, VN.d)(document.activeElement),
      FN = function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [nN, eN] of uN)
          if (!NN.includes(nN) && eN()) return nN;
        return null
      },
      fN = function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === tN.d.get("gameState") && (!(0, ON.s)() && (!HN() && null === FN(NN)))
      }
  },
  10926: (NN, nN, eN) => {
    eN.d(nN, {
      $: () => GN,
      B: () => XN,
      D: () => cN,
      H: () => YN,
      J: () => hN,
      N: () => TN,
      P: () => FN,
      S: () => dN,
      T: () => LN,
      W: () => ON,
      Y: () => tN,
      Z: () => JN,
      ab: () => oN,
      bb: () => gN,
      d: () => yN,
      e: () => sN,
      i: () => fN,
      j: () => HN,
      n: () => KN,
      r: () => wN,
      t: () => RN,
      v: () => iN,
      y: () => VN,
      z: () => rN
    });
    const tN = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      ON = tN.length,
      VN = function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(ON).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: NN
        }
      },
      uN = Object.fromEntries(tN.map(((NN, nN) => [NN, nN]))),
      KN = NN => uN[NN],
      HN = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const tN = Math.hypot(NN.x, NN.y);
        if (tN <= nN) return {
          x: 0,
          y: 0
        };
        const ON = Math.min(1, (tN - nN) / Math.max(1e-4, eN - nN));
        return {
          x: NN.x / tN * ON,
          y: NN.y / tN * ON
        }
      },
      FN = ["exponential", "linear", "boost"],
      fN = (NN, nN) => {
        const eN = Math.hypot(NN.x, NN.y);
        if (0 === eN) return {
          x: 0,
          y: 0
        };
        const tN = ((NN, nN) => {
          const eN = Math.max(0, Math.min(1, NN));
          return "linear" === nN ? eN : eN * eN
        })(eN, nN);
        return {
          x: NN.x / eN * tN,
          y: NN.y / eN * tN
        }
      },
      rN = .5,
      dN = .3,
      LN = .2,
      BN = KN("LT"),
      jN = KN("RT"),
      TN = NN => NN === BN || NN === jN,
      hN = (NN, nN) => {
        const eN = KN(nN);
        return TN(eN) ? NN[eN] > .35 : NN[eN] >= rN
      },
      RN = (NN, nN) => NN.map(((NN, eN) => TN(eN) ? nN[eN] ? NN > .35 : NN >= .55 : NN >= rN)),
      XN = ["Up", "Down", "Left", "Right"],
      YN = NN => XN.includes(NN),
      gN = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(NN.x, NN.y) < nN ? null : Math.abs(NN.x) > Math.abs(NN.y) ? NN.x > 0 ? "Right" : "Left" : NN.y > 0 ? "Down" : "Up"
      },
      JN = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      iN = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      wN = ["default", "slow", "off"],
      ZN = 800,
      bN = 250,
      GN = (NN, nN) => "off" === nN ? null : "slow" === nN ? {
        initialDelayMs: Math.max(NN.initialDelayMs, ZN),
        intervalMs: Math.max(NN.intervalMs, bN)
      } : NN;
    class sN {
      constructor(NN) {
        this.readTiming = NN, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(NN, nN) {
        return NN ? this.held ? !!(this.timing && nN >= this.nextFireMs) && (this.nextFireMs = nN + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = nN + (null !== (eN = null === (tN = this.timing) || void 0 === tN ? void 0 : tN.initialDelayMs) && void 0 !== eN ? eN : 0), !0) : (this.held = !1, !1);
        var eN, tN
      }
      reset() {
        this.held = !1
      }
    }
    const cN = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      oN = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class yN {
      constructor(NN) {
        this.timer = NN, this.direction = null
      }
      update(NN, nN) {
        return NN !== this.direction && (this.timer.reset(), this.direction = NN), this.timer.update(null !== NN, nN) ? NN : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11489: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => VN
    });
    let tN = -1 / 0;
    const ON = () => {
        tN = performance.now()
      },
      VN = NN => performance.now() - tN < NN
  },
  11437: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => VN
    });
    var tN = eN(10956),
      ON = eN(10926);
    const VN = NN => (0, ON.$)(NN, (0, tN.i)().buttonRepeat),
      uN = NN => new ON.e((() => VN(NN)))
  },
  10978: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => VN,
      h: () => KN
    });
    var tN = eN(27),
      ON = eN(10956);
    const VN = (NN, nN) => "OpenShop" === NN ? "shop" === nN : "OpenLobbyLeaderboard" !== NN || "leaderboard" === nN;
    let uN = !1;
    const KN = NN => {
        NN !== uN && (uN = NN, tN.k.dr(ON.d, (0, ON.i)()))
      },
      HN = () => ((NN, nN) => "shop" === NN && nN ? "shop" : "leaderboard")((0, ON.i)().leaderboardButton, uN)
  },
  10969: (NN, nN, eN) => {
    eN.d(nN, {
      $: () => jN,
      A: () => fN,
      E: () => HN,
      H: () => KN,
      J: () => gN,
      N: () => dN,
      O: () => LN,
      P: () => rN,
      Q: () => YN,
      T: () => FN,
      V: () => hN,
      X: () => bN,
      _: () => XN,
      bb: () => TN,
      e: () => MN,
      fb: () => BN,
      g: () => pN,
      hb: () => RN,
      k: () => GN,
      kb: () => oN,
      lb: () => VN,
      m: () => uN,
      ob: () => JN,
      q: () => ZN,
      r: () => iN,
      rb: () => DN,
      sb: () => wN,
      u: () => yN,
      x: () => CN
    });
    var tN = eN(10953),
      ON = eN(10926);
    const VN = {
        min: 25,
        max: 500,
        step: 5
      },
      uN = {
        min: 25,
        max: 100,
        step: 5
      },
      KN = {
        min: 0,
        max: .4,
        step: .01
      },
      HN = {
        min: 25,
        max: 300,
        step: 5
      },
      FN = {
        min: .5,
        max: 6,
        step: .1
      },
      fN = (NN, nN) => {
        if (!Number.isFinite(NN)) return nN.min;
        const eN = nN.min + Math.round((NN - nN.min) / nN.step) * nN.step,
          tN = Math.min(nN.max, Math.max(nN.min, eN));
        return Math.round(1e3 * tN) / 1e3
      },
      rN = NN => `${Math.round(NN)}%`,
      dN = NN => rN(100 * NN),
      LN = NN => `${NN.toFixed(1)}\xd7`,
      BN = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      jN = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      TN = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      hN = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      RN = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      XN = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      YN = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      gN = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      JN = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      iN = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      wN = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ZN = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      bN = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      GN = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      sN = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      cN = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      oN = tN.f.map((NN => {
        let {
          group: nN,
          actions: eN
        } = NN;
        const tN = eN.map((NN => ({
          kind: "action",
          action: NN
        })));
        return {
          titleKey: sN[nN],
          rows: "gameplay" === nN ? [...cN, ...tN] : tN
        }
      })),
      yN = ON.Y.filter((NN => "Home" !== NN)),
      CN = 1e4;
    class MN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = NN, this.openButton = nN, this.accepts = eN, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(NN, nN) {
        var eN;
        this.updateIgnored(NN, nN);
        const tN = nN - (null !== (eN = this.startMs) && void 0 !== eN ? eN : nN) >= 250;
        for (const ON of yN)
          if (ON !== this.cancelButton && tN && !this.ignoredUntilMs.has(ON) && NN.wasPressed(ON) && this.accepts(ON)) return {
            kind: "bind",
            button: ON
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (NN.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = nN
        }
        return null === this.cancelDownAtMs ? null : NN.isHeld(this.cancelButton) && nN - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : NN.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(NN) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (NN - this.cancelDownAtMs) / 700)
      }
      updateIgnored(NN, nN) {
        if (null === this.startMs) {
          this.startMs = nN;
          for (const nN of yN) NN.isDown(nN) && this.ignoredUntilMs.set(nN, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, nN + 250)
        }
        for (const [eN, tN] of this.ignoredUntilMs) {
          const ON = NN.isDown(eN);
          tN === 1 / 0 ? ON || eN !== this.openButton ? ON || this.ignoredUntilMs.delete(eN) : this.ignoredUntilMs.set(eN, nN + 250) : nN >= tN ? this.ignoredUntilMs.delete(eN) : ON && this.ignoredUntilMs.set(eN, 1 / 0)
        }
      }
    }
    const DN = 6e3;
    class pN {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(NN, nN) {
        let {
          pressed: eN,
          held: tN
        } = NN;
        if (eN) {
          const NN = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== NN && nN - NN < 1500 ? [...this.pressesAtMs, nN] : [nN], this.pressesAtMs.length >= 3) return 1
        }
        return tN ? (this.downAtMs ??= nN, Math.min(1, (nN - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  7447: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => uN
    });
    var tN = eN(77);
    const ON = new WeakMap,
      VN = NN => {
        var nN;
        const eN = NN.closest("[data-pad-slider]");
        return eN && null !== (nN = ON.get(eN)) && void 0 !== nN ? nN : null
      },
      uN = (NN, nN) => {
        const eN = (0, tN.useRef)(nN);
        eN.current = nN, (0, tN.useEffect)((() => {
          if (NN.current) return ((NN, nN) => (ON.set(NN, nN), () => {
            ON.get(NN) === nN && ON.delete(NN)
          }))(NN.current, {
            adjust: NN => {
              eN.current.adjust(NN)
            },
            setFraction: NN => {
              eN.current.setFraction(NN)
            },
            endDrag: () => {
              eN.current.endDrag()
            }
          })
        }), [NN])
      }
  },
  11519: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON
    });
    var tN = eN(27);
    const ON = "localBlockBroken";

    function VN() {
      return {
        onPlayerChangeBlock(NN, nN, eN, VN, uN, KN) {
          "Air" === KN && tN.k.dr(ON)
        }
      }
    }
  },
  11509: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(1490);

    function ON(NN, nN) {
      var eN, ON;
      try {
        const eN = (0, tN.c)();
        if ("function" === typeof eN) {
          const tN = new eN(NN, nN);
          if (tN.type === NN) return tN
        }
      } catch {}
      const VN = document.createEvent("Event");
      return VN.initEvent(NN, null !== (eN = null === nN || void 0 === nN ? void 0 : nN.bubbles) && void 0 !== eN && eN, null !== (ON = null === nN || void 0 === nN ? void 0 : nN.cancelable) && void 0 !== ON && ON), VN
    }
  },
  11012: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11016: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11019: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11028: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11037: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11043: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11046: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11052: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11061: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11065: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11071: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11079: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11087: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11090: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11093: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11101: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11104: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11106: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11112: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11115: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11122: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11127: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11135: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11137: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11144: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11152: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11154: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11158: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11160: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11168: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11174: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11176: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11180: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11188: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11194: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11197: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11203: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11207: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11214: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11221: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11227: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11229: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11234: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11241: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11247: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11255: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11259: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11266: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11275: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11283: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11289: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11298: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11303: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11307: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11314: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11320: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11324: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11331: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11340: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11349: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11356: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11364: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11367: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11375: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11382: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11384: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11386: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11390: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11394: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11403: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11409: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11414: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11418: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11420: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11427: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11429: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);